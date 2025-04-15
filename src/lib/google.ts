"use server";

import {
  Client,
} from "@googlemaps/google-maps-services-js";

const client = new Client();

export const autocomplete = async (input: string) => {
  if (!input) return [];
  try {
    const response = await client.placeQueryAutocomplete({
      params: {
        input,
        key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
      },
    });
    console.log(response.data.predictions); // Log predictions from the API
    return response.data.predictions ?? []; // Return the predictions or an empty array
  } catch (error) {
    console.error("Error fetching predictions:", error);
    return []; // Return an empty array in case of error
  }
};
