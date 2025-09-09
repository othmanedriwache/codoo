import {Component, OnInit} from '@angular/core';
import {TranslateService} from "@ngx-translate/core";

@Component({
  templateUrl: './invalid_input.component.html'
})
export class Invalid_inputComponent implements OnInit {

  translatePrefix = 'SECTION_1.COMPONENTS.BUTTON';

  countries!: any[];

  cities: any[];

  filteredCountries!: any[];

  value1: any;

  value2: any;

  value3: any;

  value4: any;

  value5: any;

  value6: any;

  value7: any;

  value8: any;

  value9: any;

  value10: any;

  constructor(private readonly translateService: TranslateService) {
    this.cities = [
      {name: this.translate('UPDATE'), code: 'NY'},
      {name: this.translate('DELETE'), code: 'RM'},
      {name: this.translate('SETUP'), code: 'LDN'},
    ];
  }

  ngOnInit() {
  }

  searchCountry(event: any) {
    // in a real application, make a request to a remote url with the query and return filtered results,
    // for demo we filter at client side
    const filtered: any[] = [];
    const query = event.query;
    for (let i = 0; i < this.countries.length; i++) {
      const country = this.countries[i];
      if (country.name.toLowerCase().indexOf(query.toLowerCase()) == 0) {
        filtered.push(country);
      }
    }

    this.filteredCountries = filtered;
  }

  translate(word: string): string {
    return this.translateService.instant(this.translatePrefix + '.' + word);
  }

  translateGlobal(word: string): string {
    return this.translateService.instant(word);
  }
}
