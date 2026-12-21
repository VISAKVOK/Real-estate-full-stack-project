<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\{BelongsTo,BelongsToMany,HasMany};
class Property extends Model {
 use SoftDeletes; protected $guarded=[];
 protected function casts(): array { return ['price'=>'decimal:2','land_area'=>'decimal:2','building_area'=>'decimal:2','is_featured'=>'boolean','published_at'=>'datetime']; }
 public function user(): BelongsTo { return $this->belongsTo(User::class); }
 public function propertyType(): BelongsTo { return $this->belongsTo(PropertyType::class); }
 public function province(): BelongsTo { return $this->belongsTo(Province::class); }
 public function district(): BelongsTo { return $this->belongsTo(District::class); }
 public function images(): HasMany { return $this->hasMany(PropertyImage::class)->orderByDesc('is_cover')->orderBy('sort_order'); }
 public function amenities(): BelongsToMany { return $this->belongsToMany(Amenity::class); }
 public function inquiries(): HasMany { return $this->hasMany(Inquiry::class); }
 public function favorites(): HasMany { return $this->hasMany(Favorite::class); }
 public function scopePublished($q) { return $q->where('status','published'); }
}
