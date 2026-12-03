export interface CapturedLocation {
  latitude: number;
  longitude: number;
  accuracyMeters: number;
}

export const captureLocation = async (): Promise<CapturedLocation> => {
  if (!navigator.geolocation) {
    throw new Error('Location is not available in this browser.');
  }

  const position = await new Promise<GeolocationPosition>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 20000,
      maximumAge: 30000
    });
  });

  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
    accuracyMeters: Math.round(position.coords.accuracy)
  };
};
