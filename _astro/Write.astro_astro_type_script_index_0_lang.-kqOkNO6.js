var e=document.querySelector(`[data-write]`),t=e.querySelector(`[data-after]`),n=()=>[...e.querySelectorAll(`input`)].map(e=>`${e.dataset.label} ${e.value.trim()}.`).join(`
`);e.addEventListener(`submit`,r=>{r.preventDefault(),t.replaceChildren(e.querySelector(`template`).content.cloneNode(!0));let i=t.querySelector(`[data-copy]`);i.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(`To: ${e.dataset.to}

${n()}`),i.textContent=`Copied`}catch{i.textContent=`Copying did not work`}}),location.href=`mailto:${e.dataset.to}?subject=A%20task%20that%20takes%20too%20long&body=${encodeURIComponent(n()+`
`)}`});