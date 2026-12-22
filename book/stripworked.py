import re,sys
for f in sys.argv[1:]:
    s=open(f).read(); n=s.count('::: {.box .worked}')
    s=re.sub(r'\n\n::: \{\.box \.worked\}\n.*?\n:::(?=\n)', '', s, flags=re.S)
    open(f,'w').write(s); print(f, 'removed', n, 'left', s.count('{.box .worked}'))
