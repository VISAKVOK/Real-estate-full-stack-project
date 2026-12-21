<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
class Commune extends Model { protected $guarded=[]; public function villages(): HasMany { return $this->hasMany(Village::class); } }
