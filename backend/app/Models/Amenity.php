<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Amenity extends Model { protected $guarded=[]; protected function casts(): array { return ['adjustment_percent'=>'decimal:2']; } }
