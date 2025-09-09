import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import './assets/style/echarts/theme-dark';
import { AppModule } from './app/app.module';


platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
