export const google = {
  maps: {
    places: {
      PlacesService: class PlacesService {
        constructor() {}

        async getDetails(request: { placeId: string }): Promise<unknown> {
          return new Promise((resolve) => {
            setTimeout(() => {
              resolve({
                placeId: request.placeId,
                name: "Standard Mock Polling Station",
                formatted_address: "123 Mock Street, Cityville",
                geometry: {
                  location: {
                    lat: () => 12.345,
                    lng: () => 67.890
                  }
                }
              });
            }, 800); // Simulate network latency
          });
        }
      }
    }
  }
};

export class GoogleTranslateService {
  async translate(text: string, targetLanguage: string): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`[Translated to ${targetLanguage}]: ${text}`);
      }, 500); // Simulate network latency
    });
  }
}
