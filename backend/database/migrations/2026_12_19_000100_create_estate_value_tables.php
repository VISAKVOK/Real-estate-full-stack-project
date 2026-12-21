<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('property_types', function (Blueprint $table) {
            $table->id(); $table->string('name')->unique(); $table->string('slug')->unique();
            $table->string('icon')->nullable(); $table->decimal('base_multiplier', 6, 3)->default(1); $table->timestamps();
        });
        Schema::create('provinces', function (Blueprint $table) {
            $table->id(); $table->string('name')->unique(); $table->string('slug')->unique(); $table->timestamps();
        });
        Schema::create('districts', function (Blueprint $table) {
            $table->id(); $table->foreignId('province_id')->constrained()->cascadeOnDelete(); $table->string('name');
            $table->unique(['province_id', 'name']); $table->timestamps();
        });
        Schema::create('communes', function (Blueprint $table) {
            $table->id(); $table->foreignId('district_id')->constrained()->cascadeOnDelete(); $table->string('name'); $table->timestamps();
        });
        Schema::create('villages', function (Blueprint $table) {
            $table->id(); $table->foreignId('commune_id')->constrained()->cascadeOnDelete(); $table->string('name'); $table->timestamps();
        });
        Schema::create('amenities', function (Blueprint $table) {
            $table->id(); $table->string('name')->unique(); $table->string('slug')->unique(); $table->string('icon')->nullable();
            $table->decimal('adjustment_percent', 5, 2)->default(0); $table->timestamps();
        });
        Schema::create('location_prices', function (Blueprint $table) {
            $table->id(); $table->foreignId('province_id')->constrained()->cascadeOnDelete();
            $table->foreignId('district_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('property_type_id')->nullable()->constrained()->nullOnDelete();
            $table->string('listing_purpose')->default('sale'); $table->decimal('price_per_sqm', 12, 2);
            $table->boolean('is_demo')->default(true); $table->timestamps(); $table->index(['province_id','district_id','property_type_id']);
        });
        Schema::create('estimation_adjustments', function (Blueprint $table) {
            $table->id(); $table->string('category'); $table->string('key'); $table->string('label');
            $table->decimal('factor', 7, 4); $table->boolean('active')->default(true); $table->timestamps();
            $table->unique(['category', 'key']);
        });
        Schema::create('properties', function (Blueprint $table) {
            $table->id(); $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('property_type_id')->constrained(); $table->foreignId('province_id')->constrained();
            $table->foreignId('district_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('commune_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('village_id')->nullable()->constrained()->nullOnDelete();
            $table->string('title'); $table->string('slug')->unique(); $table->text('description'); $table->string('address');
            $table->string('listing_purpose')->default('sale')->index(); $table->string('status')->default('pending')->index();
            $table->decimal('price', 14, 2); $table->string('currency', 3)->default('USD');
            $table->decimal('land_area', 10, 2)->nullable(); $table->decimal('building_area', 10, 2)->nullable();
            $table->unsignedSmallInteger('bedrooms')->default(0); $table->unsignedSmallInteger('bathrooms')->default(0);
            $table->unsignedSmallInteger('parking_spaces')->default(0); $table->unsignedSmallInteger('floors')->default(1);
            $table->unsignedSmallInteger('year_built')->nullable(); $table->string('condition')->default('good');
            $table->string('furnishing')->default('unfurnished'); $table->decimal('road_width', 7, 2)->nullable();
            $table->decimal('latitude', 10, 7)->nullable(); $table->decimal('longitude', 10, 7)->nullable();
            $table->boolean('is_featured')->default(false)->index(); $table->unsignedBigInteger('views_count')->default(0);
            $table->timestamp('published_at')->nullable(); $table->softDeletes(); $table->timestamps();
            $table->index(['status','listing_purpose','price']);
        });
        Schema::create('property_images', function (Blueprint $table) {
            $table->id(); $table->foreignId('property_id')->constrained()->cascadeOnDelete(); $table->string('path');
            $table->string('alt_text')->nullable(); $table->boolean('is_cover')->default(false); $table->unsignedSmallInteger('sort_order')->default(0); $table->timestamps();
        });
        Schema::create('amenity_property', function (Blueprint $table) {
            $table->foreignId('amenity_id')->constrained()->cascadeOnDelete(); $table->foreignId('property_id')->constrained()->cascadeOnDelete();
            $table->primary(['amenity_id','property_id']);
        });
        Schema::create('favorites', function (Blueprint $table) {
            $table->id(); $table->foreignId('user_id')->constrained()->cascadeOnDelete(); $table->foreignId('property_id')->constrained()->cascadeOnDelete();
            $table->timestamps(); $table->unique(['user_id','property_id']);
        });
        Schema::create('estimations', function (Blueprint $table) {
            $table->uuid('id')->primary(); $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('guest_token', 64)->nullable()->index(); $table->foreignId('property_type_id')->constrained();
            $table->foreignId('province_id')->constrained(); $table->foreignId('district_id')->nullable()->constrained()->nullOnDelete();
            $table->string('listing_purpose')->default('sale'); $table->decimal('estimated_price', 14, 2);
            $table->decimal('minimum_price', 14, 2); $table->decimal('maximum_price', 14, 2);
            $table->decimal('price_per_sqm', 12, 2); $table->unsignedSmallInteger('comparable_count')->default(0);
            $table->string('data_availability'); $table->string('method'); $table->json('input_snapshot');
            $table->json('calculation_snapshot'); $table->text('disclaimer'); $table->timestamps();
        });
        Schema::create('estimation_comparables', function (Blueprint $table) {
            $table->id(); $table->uuid('estimation_id'); $table->foreign('estimation_id')->references('id')->on('estimations')->cascadeOnDelete();
            $table->foreignId('property_id')->constrained()->cascadeOnDelete(); $table->decimal('price_per_sqm', 12, 2); $table->timestamps();
        });
        Schema::create('inquiries', function (Blueprint $table) {
            $table->id(); $table->foreignId('property_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete(); $table->string('name'); $table->string('email');
            $table->string('phone')->nullable(); $table->text('message'); $table->boolean('is_read')->default(false); $table->timestamps();
        });
        Schema::create('property_views', function (Blueprint $table) {
            $table->id(); $table->foreignId('property_id')->constrained()->cascadeOnDelete(); $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('session_hash', 64)->nullable(); $table->timestamp('viewed_at')->useCurrent(); $table->index(['property_id','viewed_at']);
        });
        Schema::create('activity_logs', function (Blueprint $table) {
            $table->id(); $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete(); $table->string('event');
            $table->string('subject_type')->nullable(); $table->unsignedBigInteger('subject_id')->nullable(); $table->json('metadata')->nullable(); $table->timestamps();
        });
        Schema::create('user_preferences', function (Blueprint $table) {
            $table->id(); $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete(); $table->boolean('email_notifications')->default(true);
            $table->boolean('inquiry_notifications')->default(true); $table->string('currency', 3)->default('USD'); $table->timestamps();
        });
        Schema::create('notifications', function (Blueprint $table) {
            $table->uuid('id')->primary(); $table->string('type'); $table->morphs('notifiable'); $table->text('data'); $table->timestamp('read_at')->nullable(); $table->timestamps();
        });
        Schema::create('personal_access_tokens', function (Blueprint $table) {
            $table->id(); $table->morphs('tokenable'); $table->string('name'); $table->string('token', 64)->unique();
            $table->text('abilities')->nullable(); $table->timestamp('last_used_at')->nullable(); $table->timestamp('expires_at')->nullable()->index(); $table->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['personal_access_tokens','notifications','user_preferences','activity_logs','property_views','inquiries','estimation_comparables','estimations','favorites','amenity_property','property_images','properties','estimation_adjustments','location_prices','amenities','villages','communes','districts','provinces','property_types'] as $table) Schema::dropIfExists($table);
    }
};
