import { Component, Inject, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ISearchBus, SearchComponent } from '../../model/model';
import { SearchService } from '../../service/search-service';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-search-result',
  imports: [CommonModule, DatePipe, RouterLink],
  templateUrl: './search-result.html',
  styleUrl: './search-result.css'
})
export class SearchResult {

  activatedRoute = inject(ActivatedRoute);
  searchObj: SearchComponent = new SearchComponent();
  searchService = inject(SearchService)
  searchData: ISearchBus[] = []

  constructor() {
    this.activatedRoute.params.subscribe((res:any) => {
      this.searchObj.fromLocationId = res.from;
      this.searchObj.toLocationId = res.to;
      this.searchObj.date = res.date;

      this.getSearchResult();


    })
  }

  getSearchResult() {
    console.log("Calling API with:", this.searchObj);
    this.searchService.searchBus(this.searchObj.fromLocationId, this.searchObj.toLocationId, this.searchObj.date).subscribe((res:any)=> {
      this.searchData = res;
    })

  }


}
