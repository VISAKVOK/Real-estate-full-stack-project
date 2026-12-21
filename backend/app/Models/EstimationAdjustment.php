<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class EstimationAdjustment extends Model { protected $guarded=[]; protected function casts(): array { return ['factor'=>'decimal:4','active'=>'boolean']; } }
