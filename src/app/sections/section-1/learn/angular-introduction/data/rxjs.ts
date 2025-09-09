export const rxjs: any = [
  {
    content: 'RXJS',
    type: 'title'
  },
  {
    content: 'pipe :if u want to apply (change) multiple function on observable u can use this to produce new observable',
    type: 'description'
  },
  {
    content: 'map :take observable as input and transform the data use function and return observable as input',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: '        const http$ = createHttpObservable(\'/api/courses\');\n' +
      '        http$\n' +
      '            .pipe(\n' +
      '                map(res => Object.values(res[\'payload\']))\n' +
      '            )\n' +
      '            .subscribe( courses => console.log(courses) );',
    type: 'codeTypeA'
  },
  {
    content: 'filter :if u pass array the it will iterate for each element and apply the condition that u want , if true then the element will be return else element will not be added',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: '        this.beginnerCourses = this.courses.filter(cource => cource.category =="BIGGINER");\n' +
      '        this.advancedCourses = this.courses.filter(cource => cource.category =="ADVENCE");',
    type: 'codeTypeA'
  },
  {
    content: 'tap :use to do side effect for example if u want to update some variable that are not in the observable',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: 'http$\n' +
      '            .pipe(\n' +
      '                map(res => Object.values(res[\'payload\'])),\n' +
      '                tap(()=> console.log("msg")\n' +
      '            )\n',
    type: 'codeTypeA'
  },
  {
    content: 'shareReplay :if u have multiple element that are subscribe to the same observable in this case each element will start his own request to avoid that u can share this observable between all elements ',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: '        const http$ = createHttpObservable(\'/api/courses\');\n' +
      '        const courses$ = http$\n' +
      '            .pipe(\n' +
      '                map(res => Object.values(res[\'payload\'])),\n' +
      '                shareReplay()\n' +
      '            );\n' +
      '      this.beginnerCourses$ = courses$.pipe(map(courses => courses.filter(course => course.category ==\'a\')));\n' +
      '      this.advenceCourses$ = courses$.pipe(map(courses => courses.filter(course => course.category ==\'b\')));',
    type: 'codeTypeA'
  },
  {
    content: 'concat : concatenate multiple observable by order (value of observable 1 intel complete then add observable 2 .....) ',
    type: 'description'
  },
  {
    content: 'of : to create observable like of(1,2,2,2,4,) ',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: 'const series1$ = of(\'a\', \'b\');\n' +
      'const series2$ = of(\'x\', \'y\');\n' +
      'const result$ = concat(series1$, series2$);\n' +
      'result$.subscribe(console.log); => a b x y ',
    type: 'codeTypeA'
  },
  {
    content: 'combine observable',
    type: 'description'
  },
  {
    content: '1 - ConcatMap: : create observable from chine of observable like 1 2 3 -> 1 1 1 2 2 2 3 3 3 or map i 1*2 1*2 1*2 but intel the first complete (1) then second start (2) u can use it to a void subscription in subscription because it s self subscribe' +
      ' , and syns u request intel first request finish then start the second ',
    type: 'description'
  },
  {
    content: 'fromPromise: create observable from promise',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: '  update(courseId:number) {\n' +
      '   this.form.valueChanges\n' +
      '     .pipe(\n' +
      '       concatMap(changes => this.saveCourse(courseId,changes))\n' +
      '     ).subscribe()\n' +
      '  }\n' +
      '    saveCourse(courseId:number, changes): Observable<any> {\n' +
      '        return fromPromise(fetch(`/api/courses/${courseId}`, {\n' +
      '            method: \'PUT\',\n' +
      '            body: JSON.stringify(changes)\n' +
      '        }));}',
    type: 'codeTypeA'
  },
  {
    content: '2 - merge: concat multiple observable async like every new value add in one of this observable the value will add automatically to the new observable and it\'s doesn\'t wait to complete all to give u the result not like concat but it will deliver in stream way',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: ' const series1$ = interval(1000).pipe(map(val => val*10));\n' +
      'const series2$ = interval(1000).pipe(map(val => val*100));\n' +
      'const result$ = merge(series1$, series2$);\n' +
      'result$.subscribe(console.log);=> 10 100 20 200',
    type: 'codeTypeA'
  }, {
    content: '2 - mergeMap: like concatMap but dosn\'t wait the first value of observable to finish exmple  1  2  3 ->  1 1 1 2 3 3 2 2 3 ',
    type: 'description'
  },
  {
    content: '3 - exhaustMap: if u have multiple request that fire from the same element , and the first request isn t yet replied then all other request will be ignored during the time of replay ',
    type: 'description'
  },

  {
    title: 'example-component.ts',
    code: 'fromEvent(this.saveButton.nativeElement, \'click\')\n' +
      ' .pipe(\n' +
      'exhaustMap(() => this.saveCourse(this.form.value))\n' +
      ' )\n' +
      ' .subscribe();',
    type: 'codeTypeA'
  },


  {
    content: 'debounceTime: delay for the changes , if there is multiple changes in the stream then it will take the last value after time define in the function  ',
    type: 'description'
  },

  {
    title: 'example-component.ts',
    code: 'fromEvent<any>(this.input.nativElement,keyp).pipe(\n' +
      'map(event => event.target.value),\n' +
      'debounceTime(400)',
    type: 'codeTypeA'
  },
  {
    content: 'distinctUntilChanged: if the current value like the last value emitted then it will ignore this step   ',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: 'fromEvent<any>(this.input.nativElement,keyp).pipe(\n' +
      'map(event => event.target.value),\n' +
      'debounceTime(400)\n' +
      'distinctUntilChanged()',
    type: 'codeTypeA'
  },
  {
    content: '4 - switchMap: if u have multiple request that fire from the same element , then the previous request will be canceled (unsubscribe) and launch only the last request on taking in considerations ',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: '        const searchLessons$ =  fromEvent<any>(this.input.nativeElement, \'keyup\')\n' +
      '            .pipe(\n' +
      '                map(event => event.target.value),\n' +
      '                debounceTime(400),\n' +
      '                distinctUntilChanged(),\n' +
      '                switchMap(search => this.loadLessons(search))\n' +
      '            );\n' +
      '\n' +
      '      loadLessons(search = \'\'): Observable<Lesson[]> {\n' +
      '        return createHttpObservable(\n' +
      '          `/api/lessons?courseId=${this.courseId}&pageSize=100&filter=${search}`)\n' +
      '          .pipe(\n' +
      '            map(res => res["payload"])\n' +
      '          );\n' +
      '      }',
    type: 'codeTypeA'
  },
  {
    content: ' catchError: in case of error happen in pipe like bed request or map doesn\'t work,this will trigger but take in consideration that u have to return the same type as the function example of observable use of([])',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: 'http$\n' +
      '       .pipe(\n' +
      '       catchError(err => of([]))\n' +
      '            )\n' +
      '              .subscribe(\n' +
      '                 res => console.log(\'HTTP response\', res),\n' +
      '                 err => console.log(\'HTTP Error\', err),\n' +
      '                 () => console.log(\'HTTP request completed.\')\n' +
      '                       );',
    type: 'codeTypeA'
  },

  {
    content: ' retryWhen: in case of error happen the request will repeated , u want to add some delay to avoid sending a lo of request',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: '  shareReplay(),\n' +
      '  retryWhen(errors => {\n' +
      '    return errors\n' +
      '      .pipe(\n' +
      '        tap(() => console.log(\'retrying...\')),\n' +
      '        delayWhen() => timer(2000)\n' +
      '      );\n' +
      '  } )',
    type: 'codeTypeA'
  },
  {
    content: ' startWith(): if u want to trigger an subscription with some value that replace the map content then u can use this ',
    type: 'description'
  },
  {
    title: 'example-component.ts',
    code: '        const searchLessons$ =  fromEvent<any>(this.input.nativeElement, \'keyup\')\n' +
      '            .pipe(\n' +
      '                startWith(\'\')\n' +
      '                map(event => event.target.value),\n' +
      '                debounceTime(400),\n' +
      '                distinctUntilChanged(),\n' +
      '                switchMap(search => this.loadLessons(search))\n' +
      '            );\n',
    type: 'codeTypeA'
  },
];
