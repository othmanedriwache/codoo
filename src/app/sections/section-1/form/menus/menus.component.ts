import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {MegaMenuItem, MenuItem} from 'primeng/api';
import {TranslateService} from "@ngx-translate/core";

@Component({
  templateUrl: './menus.component.html',
  encapsulation: ViewEncapsulation.None
})
export class MenusComponent implements OnInit {

  translatePrefix = 'SECTION_1.COMPONENTS.MENUS';
  breadcrumbItems!: MenuItem[];
  tieredItems!: MenuItem[];
  items!: MenuItem[];
  routeItems!: MenuItem[];
  megaMenuItems!: MegaMenuItem[];
  panelMenuItems!: MenuItem[];
  stepsItems!: MenuItem[];
  slideItems!: MenuItem[];
  menuItems!: MenuItem[];
  plainMenuItems!: MenuItem[];
  pageIndex: number = 0;

  constructor(private readonly translateService: TranslateService) {
  }

  ngOnInit() {

    this.tieredItems = [
      {
        label: this.translate('CUSTOMERS'),
        icon: 'pi pi-fw pi-table',
        items: [
          {
            label: this.translateGlobal('GLOBAL.NEW'),
            icon: 'pi pi-fw pi-plus',
            items: [
              {
                label: this.translate('CUSTOMER'),
                icon: 'pi pi-fw pi-plus'
              },
              {
                label: this.translate('DUPLICATE'),
                icon: 'pi pi-fw pi-copy'
              },

            ]
          },
          {
            label: this.translate('EDIT'),
            icon: 'pi pi-fw pi-user-edit'
          }
        ]
      },
      {
        label: this.translate('ORDERS'),
        icon: 'pi pi-fw pi-shopping-cart',
        items: [
          {
            label: this.translate('VIEW'),
            icon: 'pi pi-fw pi-list'
          },
          {
            label: this.translateGlobal('GLOBAL.SEARCH'),
            icon: 'pi pi-fw pi-search'
          }

        ]
      },
      {
        label: this.translate('SHIPMENTS'),
        icon: 'pi pi-fw pi-envelope',
        items: [
          {
            label: this.translate('TRACKER'),
            icon: 'pi pi-fw pi-compass',

          },
          {
            label: this.translate('MAP'),
            icon: 'pi pi-fw pi-map-marker',

          },
          {
            label: this.translate('MANAGE'),
            icon: 'pi pi-fw pi-pencil'
          }
        ]
      },
      {
        label: this.translate('PROFILE'),
        icon: 'pi pi-fw pi-user',
        items: [
          {
            label: this.translate('SETTINGS'),
            icon: 'pi pi-fw pi-cog'
          },
          {
            label: this.translate('BILLING'),
            icon: 'pi pi-fw pi-file'
          }
        ]
      },
      {separator: true},
      {
        label: this.translate('QUIT'),
        icon: 'pi pi-fw pi-sign-out'
      }
    ];

    this.items = [
      {
        label: this.translate('CUSTOMERS'),
        items: [
          {
            label: this.translateGlobal('GLOBAL.NEW'),
            icon: 'pi pi-fw pi-plus'
          },
          {
            label: this.translate('EDIT'),
            icon: 'pi pi-fw pi-user-edit'
          }
        ]
      },
      {
        label: this.translate('ORDERS'),
        items: [
          {
            label: this.translate('VIEW'),
            icon: 'pi pi-fw pi-list'
          },
          {
            label: this.translateGlobal('GLOBAL.SEARCH'),
            icon: 'pi pi-fw pi-search'
          }

        ]
      },
      {
        label: this.translate('SHIPMENTS'),
        items: [
          {
            label: this.translate('TRACKER'),
            icon: 'pi pi-fw pi-compass',

          },
          {
            label: this.translate('MAP'),
            icon: 'pi pi-fw pi-map-marker',

          },
          {
            label: this.translate('MANAGE'),
            icon: 'pi pi-fw pi-pencil'
          }
        ]
      }
    ];

    this.menuItems = [
      {
        label: this.translateGlobal('GLOBAL.SAVE'), icon: 'pi pi-fw pi-check'
      },
      {
        label: this.translateGlobal('GLOBAL.UPDATE'), icon: 'pi pi-fw pi-refresh'
      },
      {
        label: this.translateGlobal('GLOBAL.DELETE'), icon: 'pi pi-fw pi-trash'
      },
      {
        separator: true
      },
      {
        label: this.translateGlobal('GLOBAL.HOME'), icon: 'pi pi-fw pi-home'
      },
    ];

    this.slideItems = [
      {
        label: this.translate('CUSTOMERS'),
        icon: 'pi pi-fw pi-table',
        items: [
          {
            label: this.translateGlobal('GLOBAL.NEW'),
            icon: 'pi pi-fw pi-plus'
          },
          {
            label: this.translate('EDIT'),
            icon: 'pi pi-fw pi-user-edit'
          }
        ]
      },
      {
        label: this.translate('ORDERS'),
        icon: 'pi pi-fw pi-shopping-cart',
        items: [
          {
            label: this.translate('VIEW'),
            icon: 'pi pi-fw pi-list'
          },
          {
            label: this.translateGlobal('GLOBAL.SEARCH'),
            icon: 'pi pi-fw pi-search'
          }

        ]
      },
      {
        label: this.translate('SHIPMENTS'),
        icon: 'pi pi-fw pi-envelope',
        items: [
          {
            label: this.translate('TRACKER'),
            icon: 'pi pi-fw pi-compass',

          },
          {
            label: this.translate('MAP'),
            icon: 'pi pi-fw pi-map-marker',

          },
          {
            label: this.translate('MANAGE'),
            icon: 'pi pi-fw pi-pencil'
          }
        ]
      },
      {
        label: this.translate('PROFILE'),
        icon: 'pi pi-fw pi-user',
        items: [
          {
            label: this.translate('SETTINGS'),
            icon: 'pi pi-fw pi-cog'
          },
          {
            label: this.translate('BILLING'),
            icon: 'pi pi-fw pi-file'
          }
        ]
      }
    ];

    this.plainMenuItems = [
      {
        label: this.translate('CUSTOMERS'),
        items: [
          {
            label: this.translateGlobal('GLOBAL.NEW'),
            icon: 'pi pi-fw pi-plus'
          },
          {
            label: this.translate('EDIT'),
            icon: 'pi pi-fw pi-user-edit'
          }
        ]
      },
      {
        label: this.translate('ORDERS'),
        items: [
          {
            label: this.translate('VIEW'),
            icon: 'pi pi-fw pi-list'
          },
          {
            label: this.translateGlobal('GLOBAL.SEARCH'),
            icon: 'pi pi-fw pi-search'
          }

        ]
      }
    ];

    this.breadcrumbItems = [];
    this.breadcrumbItems.push({label: this.translate('ELECTRONICS')});
    this.breadcrumbItems.push({label: this.translate('COMPUTER')});
    this.breadcrumbItems.push({label: this.translate('NOTEBOOK')});
    this.breadcrumbItems.push({label: this.translate('ACCESSORIES')});
    this.breadcrumbItems.push({label: this.translate('BACKPACKS')});
    this.breadcrumbItems.push({label: this.translate('ITEM')});

    this.routeItems = [
      {label: this.translateGlobal('GLOBAL.PERSONAL'), routerLink: 'personal'},
      {label: this.translate('SEAT'), routerLink: 'seat'},
      {label: this.translateGlobal('GLOBAL.PAYMENT'), routerLink: 'payment'},
      {label: this.translateGlobal('GLOBAL.CONFIRMATION'), routerLink: 'confirmation'},
    ];

    this.megaMenuItems = [
      {
        label: this.translate('FASHION'), icon: 'pi pi-fw pi-tag',
        items: [
          [
            {
              label: this.translate('WOMEN'),
              items: [{label: 'Women Item'}, {label: 'Women Item'}, {label: 'Women Item'}]
            },
            {
              label: this.translate('MEN'),
              items: [{label: 'Men Item'}, {label: 'Men Item'}, {label: 'Men Item'}]
            }
          ],
          [
            {
              label: this.translate('KIDS'),
              items: [{label: 'Kids Item'}, {label: 'Kids Item'}]
            },
            {
              label: this.translate('LUGGAGE'),
              items: [{label: 'Luggage Item'}, {label: 'Luggage Item'}, {label: 'Luggage Item'}]
            }
          ]
        ]
      },
      {
        label: this.translate('ELECTRONICS'), icon: 'pi pi-fw pi-desktop',
        items: [
          [
            {
              label: this.translate('COMPUTER'),
              items: [{label: 'Computer Item'}, {label: 'Computer Item'}]
            },
            {
              label: this.translate('CAMCORDER'),
              items: [{label: 'Camcorder Item'}, {label: 'Camcorder Item'}, {label: 'Camcorder Item'}]
            }
          ],
          [
            {
              label: this.translate('TV'),
              items: [{label: 'TV Item'}, {label: 'TV Item'}]
            },
            {
              label: this.translate('AUDIO'),
              items: [{label: 'Audio Item'}, {label: 'Audio Item'}, {label: 'Audio Item'}]
            }
          ],
          [
            {
              label: this.translate('SPORTS'),
              items: [{label: 'Sports.7.1'}, {label: 'Sports.7.2'}]
            }
          ]
        ]
      },
      {
        label: this.translate('FURNITURE'), icon: 'pi pi-fw pi-image',
        items: [
          [
            {
              label: this.translate('LIVING_ROOM'),
              items: [{label: 'Living Room Item'}, {label: 'Living Room Item'}]
            },
            {
              label: this.translate('KITCHEN'),
              items: [{label: 'Kitchen Item'}, {label: 'Kitchen Item'}, {label: 'Kitchen Item'}]
            }
          ],
          [
            {
              label: this.translate('BEDROOM'),
              items: [{label: 'Bedroom Item'}, {label: 'Bedroom Item'}]
            },
            {
              label: this.translate('OUTDOOR'),
              items: [{label: 'Outdoor Item'}, {label: 'Outdoor Item'}, {label: 'Outdoor Item'}]
            }
          ]
        ]
      },
      {
        label: this.translate('SPORTS'), icon: 'pi pi-fw pi-star',
        items: [
          [
            {
              label: this.translate('BASKETBALL'),
              items: [{label: 'Basketball Item'}, {label: 'Basketball Item'}]
            },
            {
              label: 'Football',
              items: [{label: 'Football Item'}, {label: 'Football Item'}, {label: 'Football Item'}]
            }
          ],
          [
            {
              label: this.translate('TENNIS'),
              items: [{label: 'Tennis Item'}, {label: 'Tennis Item'}]
            }
          ]
        ]
      },
    ];

    this.panelMenuItems = [
      {
        label: this.translate('CUSTOMERS'),
        items: [
          {
            label: this.translateGlobal('GLOBAL.NEW'),
            icon: 'pi pi-fw pi-plus',
            items: [
              {
                label: this.translate('CUSTOMER'),
                icon: 'pi pi-fw pi-plus'
              },
              {
                label: this.translate('DUPLICATE'),
                icon: 'pi pi-fw pi-copy'
              },

            ]
          },
          {
            label: this.translate('EDIT'),
            icon: 'pi pi-fw pi-user-edit'
          }
        ]
      },
      {
        label: this.translate('ORDERS'),
        items: [
          {
            label: this.translate('VIEW'),
            icon: 'pi pi-fw pi-list'
          },
          {
            label: this.translateGlobal('GLOBAL.SEARCH'),
            icon: 'pi pi-fw pi-search'
          }

        ]
      },
      {
        label: this.translate('SHIPMENTS'),
        items: [
          {
            label: this.translate('TRACKER'),
            icon: 'pi pi-fw pi-compass',

          },
          {
            label: this.translate('MAP'),
            icon: 'pi pi-fw pi-map-marker',

          },
          {
            label: this.translate('MANAGE'),
            icon: 'pi pi-fw pi-pencil'
          }
        ]
      },
      {
        label: this.translate('PROFILE'),
        items: [
          {
            label: this.translate('SETTINGS'),
            icon: 'pi pi-fw pi-cog'
          },
          {
            label: this.translate('BILLING'),
            icon: 'pi pi-fw pi-file'
          }
        ]
      }
    ];
  }


  translate(word: string): string {
    return this.translateService.instant(this.translatePrefix + '.' + word);
  }

  translateGlobal(word: string): string {
    return this.translateService.instant(word);
  }
}
