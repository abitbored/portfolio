const sampleProduct = {
  ID: 1,
  CreatedAt: "2024-01-01T00:00:00Z",
  UpdatedAt: "2024-01-01T00:00:00Z",
  DeletedAt: null,
  name: "Notebook",
  description: "Squared paper",
  price: 12000,
  category: "stationery",
  stock: 8,
};
interface Step {
  node: string;
  action: string;
}
function requestSteps(valid: boolean): Step[] {
  return [
    {
      node: "client",
      action: `Send GET /product/${valid ? "1" : "abc"} to the public product route.`,
    },
    {
      node: "api",
      action: valid
        ? "Gin reads the path parameter. strconv.Atoi converts the text 1 to an integer."
        : "Gin passes abc to the handler. strconv.Atoi returns a conversion error, so the handler returns immediately.",
    },
    ...(valid
      ? [
          {
            node: "db",
            action:
              "GORM looks up product 1 in PostgreSQL. The sample row contains a notebook with eight units in stock.",
          },
          {
            node: "api",
            action:
              "The handler serializes the product, including its embedded GORM model fields, as JSON.",
          },
        ]
      : []),
    {
      node: "client",
      action: valid
        ? "Receive 200 OK and the product record shown above."
        : "Receive 400 Bad Request and the JSON error shown above. This path performs no database lookup.",
    },
  ];
}

export function productLookup(id: string) {
  const valid = id === "1";
  return {
    request: "GET /product/" + id,
    status: valid ? "200 OK" : "400 Bad Request",
    response: valid ? sampleProduct : { error: "invalid id format" },
    steps: requestSteps(valid),
    explanation: valid
      ? "PostgreSQL returns the sample notebook. Gin sends its record as JSON."
      : "Gin rejects the ID before issuing a database query.",
  };
}
