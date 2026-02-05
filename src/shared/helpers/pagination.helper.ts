import { PaginatedResponse, paginateOptions } from "../application/interfaces";

export class Paginator<T> {
  async paginate({ currentPage = 1, limitTo = 20, data }: paginateOptions<T>): Promise<PaginatedResponse<T>> {
    const offset = (currentPage - 1) * limitTo;

    const totalRecords = data.length;

    const paginatedData = data.slice(offset, offset + limitTo);

    const lastPage = totalRecords > 0 ? Math.ceil(totalRecords / limitTo) : 0;

    const hasMorePages = currentPage < lastPage;

    return {
      last_page: lastPage,
      total_records: totalRecords,
      current_page: +currentPage,
      has_more_pages: hasMorePages,
      data: paginatedData,
    };
  }
}
