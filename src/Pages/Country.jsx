import { useEffect, useState, useTransition } from "react";
import { getCountryData } from "../api/postApi";
import { Loader } from "../Components/UI/Loader";
import { CountryCard } from "../Components/UI/CountryCard";
import { SearchFilter } from "../Components/UI/SearchFilter";

export const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [contries, setCountries] = useState([]);

  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    try {
      startTransition(async () => {
        const res = await getCountryData();
        console.log(res, res.data);
        setCountries(res.data);
      });
    } catch (error) {
      console.log(error);
    }
  }, []);

  const searchCountry = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
  };

  const filterRegion = (country) => {
    if (filter === "all") return country;
    else {
      return country.region === filter;
    }
  };

  const filterContries = contries.filter(
    (country) => searchCountry(country) && filterRegion(country)
  );

  if (isPending) return <Loader />;

  return (
    <section className="country-section">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        contries={contries}
        setCountries={setCountries}
      />

      <ul className="grid grid-four-cols">
        {filterContries.map((curCountry, index) => {
          return <CountryCard country={curCountry} key={index} />;
        })}
      </ul>
    </section>
  );
};
