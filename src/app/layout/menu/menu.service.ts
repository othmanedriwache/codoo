import {Injectable} from '@angular/core';
import {SECTION_1} from "../../data/sidebare/SECTION_1";
import {SECTION_2} from "../../data/sidebare/SECTION_2";


@Injectable({
  providedIn: 'root'
})
export class MenuService {

  getMenuList(menuName: string) {
    switch (menuName) {
      case 'SECTION_1':
        return SECTION_1;
      case 'SECTION_2':
        return SECTION_2;
    }
    return SECTION_1;
  }

}
