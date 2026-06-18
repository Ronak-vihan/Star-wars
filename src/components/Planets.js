import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";

const fetchPlanets = async () => {
  const res = await fetch("https://swapi.info/api/planets");

  if (!res.ok) {
    throw new Error("Failed to fetch planets");
  }

  return res.json();
};

const Planets = () => {
  const [page, setPage] = useState(1);

  const { data, status } = useQuery({
    queryKey: ["planets"],
    queryFn: fetchPlanets,
  });

  const planetsPerPage = 10;

  const startIndex = (page - 1) * planetsPerPage;
  const endIndex = startIndex + planetsPerPage;

  const currentPlanets = data?.slice(startIndex, endIndex);

  const totalPages = data ? Math.ceil(data.length / planetsPerPage) : 0;

  return (
    <div>
      <h2>Planets</h2>

      {status === "pending" && <div>Loading...</div>}

      {status === "error" && <div>Error fetching data</div>}

      {status === "success" && (
        <>
          <button
            onClick={() => setPage((old) => Math.max(old - 1, 1))}
            disabled={page === 1}
          >
            Previous page
          </button>

          <span style={{ margin: "0 10px" }}>{page}</span>

          <button
            onClick={() => setPage((old) => Math.min(old + 1, totalPages))}
            disabled={page === totalPages}
          >
            Next page
          </button>

          {currentPlanets.map((planet) => (
            <div key={planet.name}>
              <h3>{planet.name}</h3>

              <p>Population - {planet.population}</p>

              <p>Terrain - {planet.terrain}</p>

              <hr />
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default Planets;
