export const POSTGRES: any = [
  {
    content: 'USE A PREVIOUS QUERY AS TABLE',
    type: 'title'
  },
  {
    content: 'if you repeat your query more than one for example check if foreign key in other  id table in this case we can sort the result of this query inside cache if i can say so',
    type: 'description'
  },
  {
    type: 'codeTypeB',
    codeA: {
      title: 'BEFORE ',
      code: 'SELECT *\n' +
        'FROM USER\n' +
        'WHERE id IN (SELECT id FROM JOB)\n' +
        '  and type not in (SELECT id FROM JOB)'
    },
    codeB: {
      title: 'AFTER ',
      code: 'WITH job_ids AS\n' +
        '    (SELECT id FROM JOB)\n' +
        'SELECT *\n' +
        'FROM USER\n' +
        'WHERE id IN (job_ids)\n' +
        '  and type NOT IN (job_ids)'
    }
  },
];
