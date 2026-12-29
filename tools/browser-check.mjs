import {mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';

function check() {
  const el=id=>document.getElementById(id);
  const click=()=>el('panel').querySelector('button').click();
  if(el('pick').options.length<30 || el('pick').value!=='09') throw Error('Catalog');
  click();
  el('layout').value='workspace';
  el('layout').dispatchEvent(new Event('change'));
  click();
  click();
  if(!el('panel').textContent.includes('Waiting for reservation ID')) throw Error('Pending');
  click();
  if(!el('panel').textContent.includes('Verified')) throw Error('Outcome');
  el('scenario').value='hold';
  el('scenario').dispatchEvent(new Event('change'));
  if(!el('results').textContent.includes('expired')) throw Error('Hold');
  el('goal').value='quote';
  el('goal').dispatchEvent(new Event('change'));
  if(!el('results').textContent.includes('Goal met')) throw Error('Quote');
  document.body.dataset.checked='yes';
}
const dir=mkdtempSync(join(tmpdir(),'ced-'));
try {
  const page=join(dir,'check.html');
  const html=readFileSync('index.html','utf8');
  writeFileSync(page,html.replace('</html>','<script>('+check.toString()+')()</script></html>'));
  const output=execFileSync(process.env.CHROME || 'google-chrome',
    ['--headless','--disable-gpu','--user-data-dir='+dir,'--dump-dom',pathToFileURL(page).href],
    {encoding:'utf8',timeout:45000});
  if(!output.includes('<body data-checked="yes"')) throw Error('Browser check failed');
  console.log('Chrome passed layout change, receipt check and booking corrections.');
} finally {
  rmSync(dir,{recursive:true,force:true});
}
