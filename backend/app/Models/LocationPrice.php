<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class LocationPrice extends Model { protected $guarded=[]; protected function casts(): array { return ['price_per_sqm'=>'decimal:2','is_demo'=>'boolean']; } }
