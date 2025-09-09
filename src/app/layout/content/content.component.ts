import {Component, OnInit} from '@angular/core';
import {MenuItem} from "primeng/api";
import {ActivatedRoute, PRIMARY_OUTLET, Router} from "@angular/router";
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
})
export class ContentComponent implements OnInit {

  breadcrumbItems: MenuItem[] = [];
  home!: MenuItem;
  displayBreadcrumbItems = true;

  public constructor(private router: Router,
                     private activatedRoute: ActivatedRoute,
                     private readonly translateService: TranslateService,) {
  }

  ngOnInit(): void {
    this.updateBreadcrumbItems();
    this.router.events.subscribe((event) => {
      this.updateBreadcrumbItems();
    });
  }

  updateBreadcrumbItems() {
    this.breadcrumbItems = [];
    if (this.router.parseUrl(this.router.url).root.hasChildren()) {
      this.displayBreadcrumbItems = true;
      this.router.parseUrl(this.router.url).root.children[PRIMARY_OUTLET].segments.forEach(value =>
        this.breadcrumbItems.push({label: this.translateService.instant('BREADCRUMB.' + value.path.toUpperCase())}))
    } else {
      this.displayBreadcrumbItems = false;
    }
    this.home = {icon: 'pi pi-home'};

  }

}
