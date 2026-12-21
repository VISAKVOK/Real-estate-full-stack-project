<?php

namespace Tests\Feature;

use App\Models\{Property,User};
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class EstateValueApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_home_and_property_filters_return_consistent_json(): void
    {
        $this->getJson('/api/v1/home')->assertOk()->assertJsonPath('success', true)->assertJsonStructure(['data'=>['statistics','featured_properties','popular_locations']]);
        $this->getJson('/api/v1/properties?property_type=Villa&min_price=1000&per_page=6')->assertOk()->assertJsonPath('success', true)->assertJsonStructure(['data','meta'=>['current_page','last_page','per_page','total']]);
    }

    public function test_user_can_register_login_and_logout(): void
    {
        $payload=['name'=>'New User','email'=>'new@example.test','password'=>'Password123','password_confirmation'=>'Password123'];
        $frontend=$this->withHeader('Origin','http://localhost:3000');
        $frontend->postJson('/api/v1/auth/register',$payload)->assertCreated()->assertJsonPath('data.email','new@example.test');
        $frontend->postJson('/api/v1/auth/logout')->assertOk();
        $frontend->postJson('/api/v1/auth/login',['email'=>'new@example.test','password'=>'Password123'])->assertOk();
    }

    public function test_property_ownership_is_enforced(): void
    {
        $property=Property::firstOrFail();
        $stranger=User::factory()->create();
        $this->actingAs($stranger)->deleteJson("/api/v1/properties/{$property->id}")->assertForbidden();
    }

    public function test_favorites_are_unique_and_removable(): void
    {
        $user=User::where('email','user@estatevalue.test')->firstOrFail();
        $property=Property::published()->whereDoesntHave('favorites',fn($q)=>$q->where('user_id',$user->id))->firstOrFail();
        $before=\App\Models\Favorite::count();
        $this->actingAs($user)->postJson("/api/v1/favorites/{$property->id}")->assertCreated();
        $this->actingAs($user)->postJson("/api/v1/favorites/{$property->id}")->assertCreated();
        $this->assertDatabaseCount('favorites', $before+1);
        $this->actingAs($user)->deleteJson("/api/v1/favorites/{$property->id}")->assertOk();
    }

    public function test_estimation_is_rule_based_and_persists_snapshot(): void
    {
        $property=Property::published()->firstOrFail();
        $response=$this->postJson('/api/v1/estimations',['property_type_id'=>$property->property_type_id,'province_id'=>$property->province_id,'district_id'=>$property->district_id,'listing_purpose'=>'sale','land_area'=>200,'building_area'=>160,'bedrooms'=>3,'bathrooms'=>2,'floors'=>2,'parking_spaces'=>1,'condition'=>'good','furnishing'=>'semi_furnished','road_width'=>12,'amenity_ids'=>[]]);
        $response->assertCreated()->assertJsonPath('success',true)->assertJsonStructure(['data'=>['estimation'=>['id','estimated_price','minimum_price','maximum_price','calculation_snapshot'],'guest_token']]);
        $this->assertDatabaseCount('estimations',31);
    }

    public function test_admin_middleware_blocks_regular_users(): void
    {
        $user=User::where('email','user@estatevalue.test')->firstOrFail();
        $this->actingAs($user)->getJson('/api/v1/admin/dashboard')->assertForbidden();
    }
}
