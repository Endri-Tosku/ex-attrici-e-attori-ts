import './style.css'


// Milestone 1
type Person = {
  readonly id: number;
  readonly name: string;
  birth_year: number;
  death_year?: number;
  biography: string;
  image: string;
};


// Milestone 2
type Nationality =
  | "American"
  | "British"
  | "Australian"
  | "Israeli-American"
  | "South African"
  | "French"
  | "Indian"
  | "Israeli"
  | "Spanish"
  | "South Korean"
  | "Chinese";

type Actress = Person & {
  most_famous_movies: [string, string, string];
  awards: string;
  nationality: Nationality;
};


// Milestone 3
function isActress(data: unknown): data is Actress {
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data && typeof data.id === "number" &&
    "name" in data && typeof data.name === "string" &&
    "birth_year" in data && typeof data.birth_year === "number" &&
    (!("death_year" in data) || typeof data.death_year === "number") &&
    "biography" in data && typeof data.biography === "string" &&
    "image" in data && typeof data.image === "string" &&
    "most_famous_movies" in data &&
    Array.isArray(data.most_famous_movies) &&
    data.most_famous_movies.length === 3 &&
    data.most_famous_movies.every((m) => typeof m === "string") &&
    "awards" in data && typeof data.awards === "string" &&
    "nationality" in data && typeof data.nationality === "string"
  );
}


async function getActress(id: number): Promise<Actress | null> {
  try {
    const response = await fetch(
      `http://localhost:3333/actresses/${id}`
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    return isActress(data) ? data : null;

  } catch (error) {
    console.error(error);
    return null;
  }
}


// Milestone 4
async function getAllActresses(): Promise<Actress[]> {
  try {
    const response = await fetch(
      `http://localhost:3333/actresses`
    );
    if (!response.ok) {
      return [];
    }
    const data = await response.json();
    if (Array.isArray(data)) {
      return data.filter(isActress);
    }
    return [];
  } catch (error) {
    console.error(error);
    return [];
  }
}


// Milestone 5
async function getActresses(ids: number[]): Promise<(Actress | null)[]> {
  const promises = ids.map((id) => getActress(id));
  return Promise.all(promises);
}

(async () => {
  console.log(await getActress(1));

  console.log(await getAllActresses());

  console.log(await getActresses([1, 2, 3]));
})();