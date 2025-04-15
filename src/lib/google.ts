"use server";

import {
  Client,
  PlaceQueryAutocompletePrediction,
} from "@googlemaps/google-maps-services-js";

const client = new Client();

export const autocomplete = async (
  input: string
): Promise<PlaceQueryAutocompletePrediction[]> => {
  if (!input) return [];
  try {
    const response = await client.placeQueryAutocomplete({
      params: {
        input,
        key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
      },
    });
    return response.data.predictions.filter(
      (p): p is PlaceQueryAutocompletePrediction => !!p.place_id
    );
  } catch (error) {
    console.error(error);
    return [];
  }
};
