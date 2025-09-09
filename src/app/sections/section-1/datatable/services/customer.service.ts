import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Injectable} from '@angular/core';

@Injectable()
export class CustomerService {

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  }

  constructor(private http: HttpClient) {
  }

  getCustomers(params?: any) {
    return this.http.get<any>('https://www.primefaces.org/data/customers', {params: params}).toPromise();
  }
}
