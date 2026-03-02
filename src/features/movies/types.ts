export interface MovieSearchResult {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

export interface MovieDetails {
  imdbID: string
  Title: string
  Year: string
  Genre: string
  Runtime: string
  Director: string
  Actors: string
  Plot: string
  Awards: string
  Poster: string
  imdbRating: string
  Response: string
}

export interface SearchResponse {
  Search?: MovieSearchResult[]
  Response: string
  Error?: string
}