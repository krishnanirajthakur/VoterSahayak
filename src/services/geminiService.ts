export class GeminiService {
  async parseQuery(query: string): Promise<{ intent: string, entities: Record<string, unknown> }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          intent: "unknown",
          entities: { raw: query }
        });
      }, 1000); // Simulate network latency
    });
  }
}
