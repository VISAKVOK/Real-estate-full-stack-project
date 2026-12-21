<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Inquiry extends Model { protected $guarded=[]; protected function casts(): array { return ['is_read'=>'boolean']; } public function property(){ return $this->belongsTo(Property::class); } }
