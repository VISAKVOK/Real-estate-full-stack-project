<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class PropertyType extends Model { protected $guarded = []; protected function casts(): array { return ['base_multiplier'=>'decimal:3']; } }
