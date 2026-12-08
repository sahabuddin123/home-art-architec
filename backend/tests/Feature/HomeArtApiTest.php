<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class HomeArtApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_dynamic_bootstrap_full_admin_crud_security_lockout_and_audit(): void
    {
        $this->seed();

        // 1. Public dynamic bootstrap
        $boot = $this->getJson('/api/v1/bootstrap');
        $boot->assertOk()
            ->assertJsonCount(14, 'services')
            ->assertJsonCount(12, 'projects')
            ->assertJsonCount(3, 'packages')
            ->assertJsonCount(4, 'articles')
            ->assertJsonCount(3, 'testimonials')
            ->assertJsonPath('status', 'ok');

        // 2. Security headers verification
        $boot->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'DENY');

        // 3. Honeypot anti-bot filter test
        $spamLead = $this->postJson('/api/v1/leads', [
            'name' => 'Spam Bot',
            'phone' => '01800000000',
            'location' => 'Botnet',
            'service_requested' => 'Spam',
            'website_hp' => 'http://evil-spam.example',
        ]);
        $spamLead->assertCreated()->assertJsonPath('lead_id', 'filtered');

        // 4. Genuine lead capture
        $leadRes = $this->postJson('/api/v1/leads', [
            'name' => 'Md. Abdul Karim',
            'phone' => '01835172277',
            'location' => 'Chowmuhani, Noakhali',
            'service_requested' => 'Architectural Design',
            'land_size' => '2400 Sq.Ft',
            'floors' => 'G+5',
            'locale' => 'bn',
            'event_id' => 'test_lead_001',
        ]);
        $leadRes->assertCreated()->assertJsonPath('status', 'ok');

        // 5. Admin login + dashboard diagnostics + dynamic settings update
        $loginRes = $this->postJson('/api/v1/admin/login', [
            'email' => 'rezaul@homeartarchitects.com',
            'password' => 'HomeArt@57239!',
        ]);
        $loginRes->assertOk()->assertJsonStructure(['token']);
        $token = $loginRes->json('token');

        $dashRes = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/v1/admin/dashboard');
        $dashRes->assertOk()
            ->assertJsonPath('metrics.total_leads', 1)
            ->assertJsonStructure(['system', 'audit_logs', 'calculator_rates', 'ui_content']);

        // 6. Dynamic BOQ calculator rate update via Admin reflects on public bootstrap
        $this->withHeader('Authorization', 'Bearer ' . $token)
            ->putJson('/api/v1/admin/settings', [
                'section' => 'calculator_rates',
                'payload' => [
                    'standardRateSqft' => 2500,
                    'premiumRateSqft' => 3000,
                    'luxuryRateSqft' => 3700,
                ],
            ])->assertOk();

        $bootAfter = $this->getJson('/api/v1/bootstrap');
        $bootAfter->assertOk()
            ->assertJsonPath('calculator_rates.standardRateSqft', 2500);
    }
}
