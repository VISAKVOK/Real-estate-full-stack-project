<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
class StorePropertyRequest extends FormRequest {
 public function authorize(): bool { return auth()->check(); }
 public function rules(): array { return ['property_type_id'=>'required|exists:property_types,id','province_id'=>'required|exists:provinces,id','district_id'=>'nullable|exists:districts,id','title'=>'required|string|max:160','description'=>'required|string|max:5000','address'=>'required|string|max:255','listing_purpose'=>'required|in:sale,rent','price'=>'required|numeric|min:1','land_area'=>'nullable|numeric|min:1','building_area'=>'nullable|numeric|min:1','bedrooms'=>'integer|min:0|max:100','bathrooms'=>'integer|min:0|max:100','parking_spaces'=>'integer|min:0|max:100','floors'=>'integer|min:0|max:200','year_built'=>'nullable|integer|min:1900|max:'.date('Y'),'condition'=>'required|in:brand_new,excellent,good,fair,needs_renovation','furnishing'=>'required|in:unfurnished,semi_furnished,fully_furnished','amenity_ids'=>'array','amenity_ids.*'=>'exists:amenities,id']; }
}
