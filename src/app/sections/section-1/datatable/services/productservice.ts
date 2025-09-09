import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {TranslationService} from "@i18n/translation.service";


@Injectable(
  {
    providedIn: 'root'
  }
)
export class ProductService {
  code = this.translationService.translate("GLOBAL.CODE");
  name = this.translationService.translate("GLOBAL.NAME");
  description = this.translationService.translate("GLOBAL.DESCRIPTION");
  price = this.translationService.translate("GLOBAL.PRICE");
  category = this.translationService.translate("GLOBAL.CATEGORY");
  IMAGES = ['bamboo-watch.jpg', 'black-watch.jpg', 'blue-t-shirt.jpg', "bracelet.jpg", "brown-purse.jpg", "chakra-bracelet.jpg", "galaxy-earrings.jpg", "game-controller.jpg", "gaming-set.jpg"]
  CATEGORIES = [this.translationService.translate("GLOBAL.INSTOCK"), this.translationService.translate("GLOBAL.LOWSTOCK")]


  constructor(private http: HttpClient, private translationService: TranslationService) {

  }

  generatePrduct(size: number) {
    let tempData: any[] = [];
    for (let i = 0; i < size; i++)
      tempData.push(
        {
          "id": Math.floor((Math.random() * 100000) + 1).toString(),
          "code": this.code + ' ' + i,
          "name": this.name + ' ' + i,
          "description": this.description + ' ' + i,
          "image": this.IMAGES[Math.floor((Math.random() * this.IMAGES.length))],
          "price": Math.floor((Math.random() * 500) + 1),
          "category": this.CATEGORIES[Math.floor((Math.random() * this.CATEGORIES.length))],
          "quantity": Math.floor((Math.random() * 100) + 1),
          "inventoryStatus": this.CATEGORIES[Math.floor((Math.random() * this.CATEGORIES.length))],
          "rating": Math.floor((Math.random() * 5) + 1)
        }
      )
    return tempData;
  }

  generateProductWithSubProducts(size: number) {
    let tempData: any[] = [];
    for (let i = 0; i < size; i++)
      tempData.push(
        {
          "id": Math.floor((Math.random() * 100000) + 1).toString(),
          "code": this.code + ' ' + i,
          "name": this.name + ' ' + i,
          "description": this.description + ' ' + i,
          "image": this.IMAGES[Math.floor((Math.random() * this.IMAGES.length))],
          "price": Math.floor((Math.random() * 500) + 1),
          "category": this.CATEGORIES[Math.floor((Math.random() * this.CATEGORIES.length))],
          "quantity": Math.floor((Math.random() * 100) + 1),
          "inventoryStatus": this.CATEGORIES[Math.floor((Math.random() * this.CATEGORIES.length))],
          "rating": Math.floor((Math.random() * 5) + 1),
          "subProduct": this.generatePrduct(Math.floor((Math.random() * 3) + 1))
        }
      )
    return tempData;
  }
}
