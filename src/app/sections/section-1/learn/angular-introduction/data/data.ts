import {rxjs} from "./rxjs";


export const LearnStructure: any = [
  {
    content: 'Decorator',
    type: 'title'
  },
  {
    content: '@input : it s used to pass parameter to child component for example app-component pass a course to course- component through ng for loop',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'app-component',
      code: '<div class="courses" *ngFor="Let course of courses"> \n' +
        '<course-card  [course]="course"> \n' +
        '</div>'
    },
    codeB: {
      title: 'course-component',
      code: '@Input() course: Course;'
    }
  },
  {
    content: '@Output :It\'s used to pass parameter to parent component for example: course-component pass to app-component selected course by emitting it ',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'app-component',
      code: 'HTML ::  <course-card\n' +
        '     (courseSelected)="onCourseSelected($event)"\n' +
        '     [course]="course" [noImageTpl]="blankImage">\n' +
        'TS   ::  onCourseSelected(course:Course) {\n' +
        '      }'
    },
    codeB: {
      title: 'course-component',
      code: '@Output(\'courseSelected\')\n' +
        'courseEmitter = new EventEmitter<Course>(); \n' +
        'onCourseViewed() {\n' +
        'this.courseEmitter.emit(this.course);\n' +
        '}'
    }
  },
  {
    content: '[ngClass] : it s used to add classes with condition (true , false ) . ' +
      ' NOTE : If u have class without condition, please add it directly to normal class, just for best practices.',
    type: 'description'
  },
  {
    title: 'example-component',
    code: '<div class="classA" *ngIf="course"  [ngClass]="{\'classB\' : true}">',
    type: 'codeTypeA'
  },
  {
    content: '[ngStyle] :it\'s used to add styles to specific element ' +
      'NOTE : u can use normal style but ngStyle better for reading , and if u have multiple style u can use class or function that return array of styles',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'course-component.html',
      code: '<div [ngStyle]="{\'text-decoration\':\'underline\'}"> \n' +
        '            OR \n' +
        '<div [ngStyle]="cardStyles()" >'
    },
    codeB: {
      title: 'course-component.ts',
      code: 'cardStyles() {\n' +
        '     return {\n' +
        '           \'background-image\': \'url(\' + this.course.iconUrl + \')\'\n' +
        '           };\n' +
        '}'
    }
  },
  {
    content: '[ngSwitch] :for multiple if conditions',
    type: 'description'
  },
  {
    title: 'example-component',
    code: '<div class="course-category" [ngSwitch]="course.category">\n' +
      '    <div class="category" *ngSwitchCase="\'BEGINNER\'">Beginner</div>\n' +
      '    <div class="category" *ngSwitchCase="\'INTERMEDIATE\'">Intermediate</div>\n' +
      '    <div class="category" *ngSwitchCase="\'ADVANCED\'">Advanced</div>\n' +
      ' </div>',
    type: 'codeTypeA'
  },
  {
    content: 'ng-container : if u don t want do create additional div to describe your need for example classes OR if condition u should use this , and it s good for dom rendering (more speed )',
    type: 'description'
  },
  {
    title: 'example-component',
    code: '<ng-container class="classa"> Lorem </ng-container>',
    type: 'codeTypeA'
  },
  {
    content: '@ViewChild : its used to get child component that exist in current component ',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'app-component.ts',
      code: 'Example 1 :     @ViewChild(CourseCardComponent)\n' +
        'Example 2 :     @ViewChild(refCource)\n' +
        '             card : CourseCardComponent;\n' +
        'Example 3 :     @ViewChild(normalElement)\n' +
        '             justElement : ElementRef;\n' +
        'onCourseSelected(course:Course) {\n' +
        '   console.log(this.card)\n' +
        '}'
    },
    codeB: {
      title: 'app-component.html',
      code: 'Example 1 :  <course-card >  </course-card> \n' +
        'Example 2 :  <course-card #refCource>  </course-card> \n' +
        'Example 3 :  <div #normalElement>  </div> \n'
    }
  },
  {
    content: '@ViewChildren : its used to get all children that have the same tag as specified in reference area (as view ViewChild) that exist in current component ',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'app-component.ts',
      code: '@ViewChildren(CourseCardComponent ,{read:ElementRef})\n' +
        'cards:QueryList<CourseCardComponent>\n' +
        '//read:ElementRef to cast cource to html element\n' +
        'functionX(){\n' +
        '  this.cards.first; // to get first element\n' +
        '  this.cards.last; // to get last element\n' +
        '  this.cards.changes.subscribe(\n' +
        '    data => console.log(data)\n' +
        '  )// activated when data change , add or delete some course\n' +
        '\n' +
        '}'

    },
    codeB: {
      title: 'app-component.html',
      code: '<course-card >  </course-card> \n' +
        '<course-card>  </course-card> \n'
    }
  }, {
    content: 'LifeCycle',
    type: 'title'
  },
  {
    content: '@ngAfterViewInit :Its when dom start to render this component,' +
      ' so if u want to change the data of the current component it well through an error because he well be confuser of witch data to render' +
      ' [before or after data change. (infinite loop)]',
    type: 'description'
  },
  {
    content: '@ng-content : its used to project the data that received by the parent element',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'app-component.ts',
      code: '<course-card > <img src="/assets/empty-image.png"> </course-card>'
    },
    codeB: {
      title: 'course-card-component.html',
      code: 'Example 1 : <ng-content ></ng-content>\n' +
        'Example 2 : <ng-content select="img"></ng-content>\n' +
        'it\'s used css selector\n ' +
        'NOTE : if you use ng-content with selector and in the end u do <ng-content ></ng-content> then that will project the rest of the data '
    }
  }, {
    content: '@ContentChildren : its used to project or use data that exist in parent component (NOTE : That will not work with ViewChild not the same component)',
    type: 'description'
  }
  , {
    content: '@ContentChild : its used to project just one element',
    type: 'description'
  },
  {
    content: 'NOTE  : ContentChildren - ContentChildren it\'s used often when the parent pass data with ng-content so the child can t use ViewChild in this case it s better to use ContentChildren  ',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'app-component.ts',
      code: '<course-card >\n' +
        '  <img src="/assets/empty-image.png" #blankImage>\n' +
        '  <img src="/assets/empty-image.png" #blankImage>\n'
        + '</course-card>'
    },
    codeB: {
      title: 'course-card-component.html',
      code: 'Example 1 :    @ContentChildren(\'img\')  // to reference by css tag \n' +
        '            images\n' +
        'Example 2  :   @ContentChildren(CourseImageComponent)//  to reference by angular component\n' +
        '              images: QueryList<CourseImageComponent>;'
    }
  },
  {
    content: 'ng-template : if you don\'t want to repeat code or use if else condition u can use this',
    type: 'description'
  },
  {
    title: 'example-component',
    code: '<ng-content select="course-image" *ngIf="course.iconUrl; else noImage"></ng-content>\n' +
      '<ng-template #noImage let-data="dataName">\n' +
      '    <img src="no-img.png"> data \n' +
      '</ng-template>',
    type: 'codeTypeA'
  },
  {
    content: 'NOTE :u can pass template to child component by using TemplateRef',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'app-component.html',
      code: '<ng-template #blankImage let-courseName="description">\n' +
        '    <img src="/assets/empty-image.png">\n' +
        '</ng-template>\n' +
        '<course-card [course]="course" [noImageTpl]="blankImage"> </course-card>'
    },
    codeB: {
      title: 'course-card-component.ts',
      code: '@Input()\n' +
        'noImageTpl: TemplateRef<any>;\n' +
        'IN HTML <ng-container  *ngTemplateOutlet="noImageTpl;context: {description:course.description}">\n' +
        '        </ng-container>'
    }
  },
  {
    content: 'Decorator Part 2 ',
    type: 'title'
  },
  {
    content: '@Directive : it s used to apply multiple condition on chosen element like style , event ... ',
    type: 'description'
  }, {
    content: '@HostBinding :to bind some style or update attribute of dom element ',
    type: 'description'
  },

  {
    type: 'codeTypeB',
    codeA: {
      title: 'app-component.html',
      code: '@Directive({\n' +
        '    selector: \'[highlighted]\',\n' +
        '})\n' +
        'export class HighlightedDirective {\n' +
        '    @Input(\'highlighted\')\n' +
        '    isHighlighted = false;\n' +
        '    @HostBinding(\'class.highlighted\')\n' +
        '    get cssClasses() {\n' +
        '        return this.isHighlighted;\n' +
        '    }}'
    },
    codeB: {
      title: 'course-card-component.ts',
      code: '<course-card [highlighted]="true" >\n' +
        '</course-card>'
    }
  },
  {
    content: '@HostListener : to add event listener to the directive',
    type: 'description'
  },
  {
    title: 'example-component',
    code: '    @HostListener(\'mouseleave\')\n' +
      '    mouseLeave() {\n' +
      '        this.isHighlighted = false;\n' +
      '    }',
    type: 'codeTypeA'
  },
  {
    content: 'Call functions in directive  : in this case u have to export directive and add the reference of the directives to html element',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'directive.ts',
      code: '@Directive({\n' +
        '    selector: \'[highlighted]\',\n' +
        '    exportAs: \'hl\'\n' +
        '})\n' +
        'export class HighlightedDirective {\n' +
        '  toggle() {\n' +
        '    this.isHighlighted = !this.isHighlighted;\n' +
        '  }\n' +
        '}'
    },
    codeB: {
      title: 'course-card-component.html',
      code: '            <course-card highlighted #highlighter="hl">\n' +
        '                <div (dblclick)="highlighter.toggle()" > </div>\n' +
        '            </course-card>'
    }
  },
  {
    content: 'NOTE : you can also use directive function in component.ts by view chilled',
    type: 'description'
  },
  {
    title: 'example-component',
    code: '    @ViewChild(CourseCardComponent, { read: HighlightedDirective })\n' +
      '    highlighted: HighlightedDirective;',
    type: 'codeTypeA'
  },
  {
    content: '@Directive structural ex *ngIf : it s apply  in the head of the element to instantiate ng-template  ',
    type: 'description'
  },
  {
    title: 'example-component.html',
    code: ' A = <ng-template [ngIf]="courses[0]" let-course>\n' +
      ' B =  <div *ngIf="courses[0]" >' +
      ' A = B',
    type: 'codeTypeA'
  },
  {
    content: 'ViewContainerRef : to create the ng-template condition   ',
    type: 'description'
  },
  {
    content: 'TemplateRef : contain the template structure    ',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'directive.ts',
      code: '@Directive({\n' +
        '  selector: \'[ngxUnless]\'\n' +
        '})\n' +
        'export class NgxUnlessDirective {\n' +
        '  visible = false;\n' +
        '  constructor(private templateRef: TemplateRef<any>, private viewContainer: ViewContainerRef) {}\n' +
        '  @Input()\n' +
        '  set ngxUnless(condition:boolean) {\n' +
        '      if (!condition && !this.visible) {\n' +
        '          this.viewContainer.createEmbeddedView(this.templateRef);\n' +
        '          this.visible = true;\n' +
        '      }\n' +
        '      else if (condition && this.visible) {\n' +
        '          this.viewContainer.clear();\n' +
        '          this.visible = false;\n' +
        '      }\n' +
        '  }}'
    },
    codeB: {
      title: 'course-card-component.html',
      code: '                <course-image [src]="course.iconUrl"\n' +
        '                              *ngxUnless="!course.iconUrl">\n' +
        '                </course-image>'
    }
  },
  {
    content: 'View Encapsulation : the css will only applied to the current component  ',
    type: 'description'
  },
  {
    content: 'Note : angular will add special id to css class , in this way class css will not applied to other component ex : classA [id]',
    type: 'description'
  }, {
    content: ':host : to style the component it s self for ex : course-component in css will be :host ',
    type: 'description'
  },
  {
    title: 'example-component.css',
    code: ':host {\n' +
      '    display: block;\n' +
      '}',
    type: 'codeTypeA'
  }, {
    content: 'ng-deep : in case that u want to style an element inside your component u need to add ng-deep because angular css id in the html element will take th id of global angular id not the id of the component ',
    type: 'description'
  },
  {
    title: 'example-component.css',
    code: '.course-card ::ng-deep .course-description {\n' +
      '    max-width: 360px;\n' +
      '}',
    type: 'codeTypeA'
  }, {
    content: ':host-context : work as ng-deep but this will specified the class ex ::ng-deep .a .b -> .a .b but :host-context(.a) .b -> .a .b-id ',
    type: 'description'
  },
  {
    title: 'example-component.css',
    code: ':host-context(.a) .course-card {\n' +
      '    background: lightsalmon;\n' +
      '}',
    type: 'codeTypeA'
  },
  {
    content: 'encapsulation',
    type: 'title'
  },
  {
    content: 'ViewEncapsulation.Emulated  : the default value , the above description will apply in this case ',
    type: 'description'
  }, {
    content: 'ViewEncapsulation.None  : the css well be general in all cases so :host .... will not apply  ',
    type: 'description'
  }, {
    content: 'ViewEncapsulation.ShadowDom  : = Emulated but using dom properties  ',
    type: 'description'
  },
  {
    content: 'Services',
    type: 'title'
  }, {
    content: ' HttpParams : to send extra info in your url ',
    type: 'description'
  },
  {
    title: 'example-component.css',
    code: '      const params = new HttpParams()\n' +
      '          .set("page", "1")\n' +
      '          .set("pageSize", "10");\n' +
      '      return this.http.get<Course[]>(\'/api/courses\', {params});\n',
    type: 'codeTypeA'
  }, {
    content: 'Observable : it s gonna observe (wait fo the response of http Req) so to get the data u should use async in EXMPLE 1 or subscribe in EXAMPLE 2',
    type: 'description'
  },
  {
    content: 'async : will subscribe and destroy the component automatically   ',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'component.ts',
      code: '    courses$ :Observable<Course[]>;\n' +
        '    ngOnInit() {\n' +
        '        this.courses$ = this.http.get<Course[]>(\'/api/courses\', {params});\n' +
        '    }'
    },
    codeB: {
      title: 'course-card-component.html',
      code: '<div *ngIf="courses$ |async as courses" >\n' +
        '   <course-card *ngFor="let course of  courses  "> </course-card>\n' +
        '</div>'
    }
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'component.ts',
      code: '    courses: Course[] ;\n' +
        '    ngOnInit() {\n' +
        '       this.http.get<Course[]>(\'/api/courses\', {params})\n.subscribe(data => this.courses = data);\n' +
        '    }'
    },
    codeB: {
      title: 'course-card-component.html',
      code: ' <course-card *ngFor="let course of  courses  "> </course-card>'
    }
  },
  {
    content: 'Custom Service : u can create your owen service and add add parameter  {providedIn:\'root\'} that mean one instance of this service for all ur application',
    type: 'description'
  },
  {
    title: 'example-component.css',
    code: '@Injectable({providedIn:\'root\'})\n' +
      'export class CoursesService {}',
    type: 'codeTypeA'
  },
  {
    content: 'HttpHeaders: u can add your owen header to the hht request like authentification ',
    type: 'description'
  },
  {
    title: 'example-component.css',
    code: 'const headers = new HttpHeaders().set("X-Auth", "userId");\n' +
      'return this.http.put(`/api/courses/${course.id}`,\n' +
      'course,{headers});',
    type: 'codeTypeA'
  },
  {
    content: 'providedIn: to create an instance of the service  (factory function)',
    type: 'description'
  },
  {
    title: 'example-services.ts',
    code: '@Injectable({providedIn:\'root\'})\n',
    type: 'codeTypeA'
  },
  {
    content: 'provided : u can create u own provider in the component level in this cas it well create new service for each component (u can use this in case of storing data in service level) ',
    type: 'description'
  },
  {
    content: 'NOTE: if service is injected inside constructor of the component then it well search fo provider for this service in the same component, if it doesn\'t exit then it well search at parent component level... ',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: '@Component({\n' +
      '  selector: \'app-datatable-lazy\',\n' +
      '  templateUrl: \'./welcome.component.html\',\n' +
      '  providers : [\n' +
      '    CourseService ]})',
    type: 'codeTypeA'
  },
  {
    content: 'provided Object : u can create u own object that injected in the root level like configuration type  ',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'config.ts',
      code: 'export interface AppConfig {\n' +
        '  string;\n' +
        '  number;\n' +
        '}\n' +
        'export const APP_CONFIG: AppConfig = {\n' +
        '  apiUrl: \'http://localhost:9000\',\n' +
        '  courseCacheSize: 10\n' +
        '};\n' +
        'export const CONFIG_TOKEN =\n' +
        '  new InjectionToken<AppConfig>(\'CONFIG_TOKEN\',\n' +
        '    {\n' +
        '      providedIn: \'root\',\n' +
        '      factory: () => APP_CONFIG\n' +
        '    });'
    },
    codeB: {
      title: 'course-card-component.ts',
      code: '    constructor(\n' +
        '@Inject(CONFIG_TOKEN) private config: AppConfig\n) {}'
    }
  },
  {
    content: '@Self: if u want to inject service that have some data , and u does not want to shar this data between other component the u must use @ self with defining providers in the current component ',
    type: 'description'
  },

  {
    title: 'example-component.ts',
    code: '@Component({\n' +
      '  selector: \'app-datatable-lazy\',\n' +
      '  templateUrl: \'./welcome.component.html\',\n' +
      '  providers : [\n' +
      '    CourseService ]})\n' +
      'export class CourseCardComponent implements  OnInit {\n' +
      '  constructor(@Self() private coursesService: CoursesService) {}}',
    type: 'codeTypeA'
  },
  {
    content: '@SkipSelf: the service will inject from parent component (will not search in the current component for a provider ) ',
    type: 'description'
  },
  {
    content: '@host: if u want to inject service inside directive and u want this service provider coming from component that applied to this directive then u can add @host to service injection ',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: 'export class HighlightedDirective {\n' +
      '  constructor(@Host() private coursesService: CoursesService) {\n' +
      '  }\n' +
      '}',
    type: 'codeTypeA'
  },
  {
    content: 'Default change detection : every event like keyUp mouseOver ... or ajax request ou timeOut angular well run check for every variable to determined if it s modified Or not (it s cost some performance in large application but it s recommended for async modification)',
    type: 'description'
  },
  {
    content: 'changeDetection :OnPush ' +
      '1 - if the input of a branch doesn\'t change then skipe the inter branch ' +
      '2 - in input case we are comparing object reference with another that means if u doesn\'t change the all object a = b the change detection will not start ' +
      '3 - observable will not trigger onpush mechanism but async will do' +
      '4 - if u don t want to trigger browser change on some variable u can use @Attribute ',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'config.ts',
      code: '<course type="example></course>" '
    },
    codeB: {
      title: 'course-card-component.ts',
      code: '    constructor(@Attribute(\'type\') private type: string) {}'
    }
  },
  {
    content: 'ngDoCheck : lifeCycle launch every time variable Or event change',
    type: 'description'
  },
  {
    content: 'LifeCycle',
    type: 'title'
  },
  {
    content: 'constructor : the first function to execute when trying to create component , launch 1 only one type for every new component',
    type: 'description'
  },
  {
    content: 'Note : For best practise u should not init values here, it\'s should be empty ',
    type: 'description'
  },
  {
    content: 'onInit : the second function to execute when trying to create component , launch 1 only one type for every new component',
    type: 'description'
  },
  {
    content: 'Note : For best practise u should init values here',
    type: 'description'
  },
  {
    content: 'ngAfterContentChecked :The third function execute when trying to create the component, launch every time change detector triggered, it well check for modification in ngcontent to render it again. ',
    type: 'description'
  },
  {
    content: 'Note :U can update all values her except the value that are in ngconter because it well create infinite loop (Check - > modification -> check -> ... )',
    type: 'description'
  }, {
    content: 'ngAfterViewChecked :The fourth function execute when trying to create the component, launch every time change detector triggered, it well check for modification in all current component for any modification ',
    type: 'description'
  },
  {
    content: 'Note :U can\'t update any values her because it well create infinite loop (Check - > modification -> check -> ... )',
    type: 'description'
  },
  {
    content: 'OnDestroy :The last function execute , launch ones when the component well destroy (like living the component) ',
    type: 'description'
  },
  {
    content: 'Modules',
    type: 'title'
  },
  {
    content: 'Declaration: : to declare the component and directive that are part of this module',
    type: 'description'
  },
  {
    content: 'imports: : To import third-party helpers',
    type: 'description'
  }, {
    content: 'providers:If u have some services and the decorators in this service is @Injectable() without declaring the root, then u can declare this service here.  ',
    type: 'description'
  },

  {
    content: 'bootstrap :declare the component that are in the index  ( multiple component in the launch time ) ',
    type: 'description'
  },

  {
    content: 'export :if u have some component that u want to use theme in other modules , then u should export this component ',
    type: 'description'
  },
  {
    content: 'Pipe',
    type: 'title'
  },
  {
    content: 'Pipe :it\'s used when trying to transform data ',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'pipeName.pipe.ts',
      code: '@Pipe({ name : pipeName }) \n' +
        'export class pipeName implements PipeTransform { \n' +
        'transform (course , category){ \n' +
        'return course.filter(data => course.description === category) \n' +
        '}'
    },
    codeB: {
      title: 'course-card-component.html',
      code: '<course *ngFor="course of courses | pipeName : "BIGGINER" ></course>'
    }
  },
  {
    content: 'NOTE  1:in this example if the courses change some mutated data like cource[0] pipe well not triger again , because pure : true ',
    type: 'description'
  }, {
    content: 'NOTE  2: pure : false well reduce a lot of performance because it will launch every time some data changes  ',
    type: 'description'
  },
  ...rxjs
];
