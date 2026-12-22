import re,sys,glob
for f in sorted(glob.glob('src/*.Rmd')):
    s=open(f).read()
    parts=re.split(r'(::: \{\.box \.worked\}.*?\n:::)', s, flags=re.S)
    worked=''.join(p for p in parts if p.startswith('::: {.box .worked}'))
    other=''.join(p for p in parts if not p.startswith('::: {.box .worked}'))
    code=lambda t: '\n'.join(re.findall(r'```\{r[^}]*\}\n(.*?)```', t, flags=re.S))
    wn=set(re.findall(r'^\s*([A-Za-z_.][\w.]*)\s*(?:<-|\$[\w]+\s*<-|\[)', code(worked), flags=re.M))
    wn|=set(re.findall(r'\b([A-Za-z_.][\w.]*)\s*<-', code(worked)))
    oc=code(other)
    clash=sorted(n for n in wn if re.search(r'\b'+re.escape(n)+r'\b', oc))
    if clash: print(f, clash)
