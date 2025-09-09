import {Injectable} from '@angular/core';
import {ActivatedRouteSnapshot, Resolve, RouterStateSnapshot} from '@angular/router';
import {MenuService} from "./layout/menu/menu.service";

@Injectable({
  providedIn: 'root'
})
export class sidebarMenuResolver implements Resolve<any> {
  /**
   * Constructor
   */
  constructor(private menuService: MenuService) {
  }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------

  /**
   * Use this resolver to resolve initial mock-api for the application
   *
   * @param route
   * @param state
   */
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): any {
    let sidebarMenuName = route.data['sidebarMenuName'];
    return this.menuService.getMenuList(sidebarMenuName);
  }
}
