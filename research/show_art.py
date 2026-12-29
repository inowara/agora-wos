import re
t=open('research/konstytucja.txt',encoding='utf-8').read()
t=re.sub(r'\n©Kancelaria Sejmu.*?\n','\n',t)
t=re.sub(r'\n\d+\n','\n',t)
for key in ['Art. 82.', 'Art. 83.', 'Art. 84.', 'Art. 85.', 'Art. 86.', 'Art. 144.', 'Art. 194.', 'Art. 204.', 'Art. 208.', 'Art. 213.']:
    i=t.find(key)
    print('=====',key,'=====')
    print(t[i:i+1100].replace('\n',' '))
