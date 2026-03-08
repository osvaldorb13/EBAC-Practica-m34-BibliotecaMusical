import { render, screen } from "@testing-library/react";
import useFetch from "./useFetch";

// Componente de prueba para useFetch
const TestFetchComponent = ({ url }) => {
  const { data, loading, error } = useFetch(url);
  if (loading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data) return <div>Sin datos</div>;
  return <div>Data: {JSON.stringify(data)}</div>;
};

describe("useFetch Hook", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  test("debe manejar el estado de carga y éxito", async () => {
    fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ test: "ok" }),
      }),
    );

    render(<TestFetchComponent url="http://test.com" />);
    expect(screen.getByText(/cargando/i)).toBeInTheDocument();

    await screen.findByText(/data: {"test":"ok"}/i);
  });

  test("debe manejar errores de red", async () => {
    fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: false,
        status: 404,
        statusText: "Not Found",
      }),
    );

    render(<TestFetchComponent url="http://test.com" />);
    await screen.findByText(/error: error: 404 not found/i);
  });
});
