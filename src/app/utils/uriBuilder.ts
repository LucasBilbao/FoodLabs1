export class UriBuilder {
  private path: string = '';
  private queries: string = '';

  public setPath(path: string): UriBuilder {
    this.path = path;
    return this;
  }

  public addParameter(param: any): UriBuilder {
    this.path = `${this.path}/${param}`;
    return this;
  }

  public addQueries<T>(queries: T | any): UriBuilder {
    const newQueries = Object.entries(queries).reduce(
      (prev, [key, value]) => `${prev}${key}=${value}&`,
      ''
    );

    this.queries = `${this.queries}${newQueries}`;
    return this;
  }

  public addQuery(key: string, value: string | number): UriBuilder {
    this.queries = `${this.queries}${key}=${value}&`;

    return this;
  }

  public build() {
    return `${this.path}?${this.queries}`;
  }
}
