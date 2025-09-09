import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from "rxjs";
import {ApiResponse} from "../../../models/ApiResponse";
import {Phrase, SignalPhrase} from "../Translation";

@Injectable({
  providedIn: 'root'
})
export class PhrasesService {

  private baseUrl = 'http://localhost:8044/phrase';

  constructor(private http: HttpClient) {
  }

  addPhraseFromSection(phrase: Phrase): Observable<ApiResponse<SignalPhrase>> {
    return this.http.post<ApiResponse<SignalPhrase>>(this.baseUrl, phrase);
  }

  updatePhraseBySection(section_id: string, phrase: Phrase): Observable<ApiResponse<SignalPhrase>> {
    return this.http.put<ApiResponse<SignalPhrase>>(this.baseUrl + '/update_from_section/' + section_id, phrase);
  }

  deletePhraseBySection(section_id: string, phrase: Phrase): Observable<ApiResponse<SignalPhrase>> {
    return this.http.post<ApiResponse<SignalPhrase>>(this.baseUrl + '/delete_from_section/' + section_id, phrase);
  }

}
