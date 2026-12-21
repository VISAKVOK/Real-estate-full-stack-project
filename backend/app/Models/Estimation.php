<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
class Estimation extends Model { use HasUuids; public $incrementing=false; protected $keyType='string'; protected $guarded=[]; protected function casts(): array { return ['input_snapshot'=>'array','calculation_snapshot'=>'array','estimated_price'=>'decimal:2','minimum_price'=>'decimal:2','maximum_price'=>'decimal:2']; } }
