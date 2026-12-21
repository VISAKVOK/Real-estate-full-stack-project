<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
class StoreEstimationRequest extends FormRequest {
 public function authorize(): bool { return true; }
 public function rules(): array { return ['property_type_id'=>'required|exists:property_types,id','province_id'=>'required|exists:provinces,id','district_id'=>'nullable|exists:districts,id','listing_purpose'=>'required|in:sale,rent','land_area'=>'nullable|numeric|min:1|max:1000000','building_area'=>'nullable|numeric|min:1|max:1000000','bedrooms'=>'nullable|integer|min:0|max:100','bathrooms'=>'nullable|integer|min:0|max:100','floors'=>'nullable|integer|min:0|max:200','parking_spaces'=>'nullable|integer|min:0|max:100','year_built'=>'nullable|integer|min:1900|max:'.date('Y'),'condition'=>'required|in:brand_new,excellent,good,fair,needs_renovation','furnishing'=>'nullable|in:unfurnished,semi_furnished,fully_furnished','road_width'=>'nullable|numeric|min:0|max:200','amenity_ids'=>'array','amenity_ids.*'=>'exists:amenities,id']; }
}
