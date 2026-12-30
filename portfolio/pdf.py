"""Generate the English and Norwegian short and detailed CVs. Requires Node and ReportLab."""
from pathlib import Path
import subprocess, json, os
from reportlab.pdfgen import canvas
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
BASE=Path(__file__).resolve().parent
os.chdir(BASE)
for font,suffix in (('DM','400Regular'),('DMB','700Bold')):
    fm.registerFont(TTFont(font,'assets/fonts/DMSans_'+suffix+'.ttf'))
W,H=A4
L=40; R=W-L; span=R-L
ink='#14213A'; blue='#2056C5'; muted='#44546B'; pale='#EAF2FF'; dim='#CBD8E8'
def color(c):return colors.HexColor(c)
def line(y,x=L,end=R):
    pdf.setStrokeColor(color(dim));pdf.setLineWidth(.55);pdf.line(x,y,end,y)
def text(v,x,y,z=10,font='DM',c=ink,right=False,url=None):
    pdf.setFillColor(color(c));pdf.setFont(font,z)
    width=fm.stringWidth(v,font,z)
    if right:x-=width
    if x+width>R+1 or x<L-1 or y<20:raise ValueError((v,x,width,y))
    pdf.drawString(x,y,v)
    if url:pdf.linkURL(url,(x,y-2,x+width,y+z+1),relative=0,thickness=0)
    return width
def para(v,y,z=10.4,leading=14.6,c=muted,x=L,width=span,font='DM'):
    for s in simpleSplit(v,font,z,width):
        text(s,x,y,z,font,c);y-=leading
    return y
def month(d):
    if not d:return t('Present','d.d.')
    return months[int(d[5:7])-1]+' '+d[:4]
def credential_date(d):
    if not d: return '–'
    if len(d)==7: return month(d)
    return str(int(d[-2:]))+t(' ','. ')+month(d)
def dates(a,b):
    if a==b:return month(a)+t(' · 1 month',' · 1 måned')
    return month(a)+' – '+month(b)
def header(title=None):
    global page
    page+=1
    pdf.setFillColor(color(blue));pdf.rect(0,H-5,W,5,fill=1,stroke=0)
    if title:
        text('DIPESH PRADHAN, PhD',L,H-38,9.3,'DMB',blue)
        text(p['title'],R,H-38,9.3,'DM',muted,True)
        text(title,L,H-78,24,'DMB')
        line(H-94)
        return H-121
    text('Dipesh Pradhan, PhD',L,H-62,28,'DMB')
    text(p['title'],L,H-87,15,'DMB',blue)
    text(p['location']+'   /   Gren Utvikling',L,H-108,10.5,'DM',muted)
    x=L
    for name,url in [(ct['email'],'mailto:'+ct['email']),('LinkedIn',ct['linkedin']),('GitHub',ct['github']),('Google Scholar',ct['scholar'])]:
        x+=text(name,x,H-130,10,'DMB',blue,url=url)+16
    line(H-145)
    return para(p['intro'],H-169,11.6,16.4,ink)-10
def section(title,y):
    text(title,L,y-8,14.5,'DMB',blue);return y-30
def end(y):
    print(lang,page,'space',round(y-36))
    if y<41:raise ValueError('Page content too close to footer')
    line(45);text('dipsy88.github.io/cv/',L,27,8,'DMB',blue,url=ct['url'])
    text(month(p['updated']).capitalize()+'     /     '+str(page)+'  '+t('of','av')+'  '+str(total),R,27,8,'DM',muted,True)
    pdf.showPage()
def project(x,y,full):
    name=x['client']
    when=dates(x['from'],x['to']) if x['to'] else t('From ','Fra ')+fullmonths[int(x['from'][5:7])-1]+' '+x['from'][:4]
    text(name,L,y,13.4,'DMB');text(when,R,y,10,'DMB',blue,True)
    sub=x['role']+'  ·  '+x['project']
    if x.get('via'):sub+='  /  '+x['via']
    y=para(sub,y-17,10.25,14,ink,font='DMB')-3
    if x['points']:
        y=para(x['brief'],y)
    if full:
        for point in x['points']:
            text('•',L,y-2,10,'DMB',blue)
            y=para(point,y-2,10.25,14,muted,L+12,span-12)
        if x['stack']:y=para('  ·  '.join(x['stack']),y-3,9.3,12,blue)
    return y-19
def expertise(y,howmany):
    y=section(t('Technical expertise','Teknisk kompetanse'),y)
    for _,a,b in p['expertise'][:howmany]:
        y=para(a,y,10.5,14,ink,font='DMB')
        y=para('  ·  '.join(b),y,10.1,14)-(5 if total==2 else 8)
    return y
def employers(y):
    y=section(t('Employment history','Arbeidserfaring'),y)
    for company,a,b,role,body,ic in p['jobs']:
        when=dates(a,b)
        if company=='Simula Research Laboratory':when+=t(' + Sep – Nov 2019 (20%)',' + sep. – nov. 2019 (20 %)')
        if company=='Enoro':when+=t(' + 2014 (50%)',' + 2014 (50 %)')
        text(company,L,y,11,'DMB')
        text(when,R,y,9.4,'DM',muted,True)
        text(role,L,y-14,10,'DM',muted)
        y-=31 if total==2 else 35
    return y
def education(y):
    y=section(t('Education','Utdanning'),y)
    for degree,college,d in p['education']:
        text(degree,L,y,10.7,'DMB')
        text(d,R,y,9.6,'DM',muted,True)
        text(college,L,y-14,10,'DM',muted)
        y-=30 if total==2 else 33
    return y
def certifications(y):
    y=section(t('Certifications','Sertifiseringer'),y)
    # The blue certificate names carry the official Microsoft verification links.
    for label,x in ((t('Issuer','Utsteder'),R-148),(t('Earned','Oppnådd'),R-74),(t('Expires','Utløper'),R)):
        text(label,x,y+22,9,'DMB',muted,True)
    for row in p['certs']:
        issuer,title,code,start,expiry,url=row+[None]*(6-len(row))
        title=title.removeprefix('Oracle ')
        text(code,L,y,9.35,'DMB',blue if url else ink,url=url)
        width=text(title,L+42,y,9.35,'DMB',blue if url else ink,url=url)
        if L+42+width>R-205:raise ValueError('Credential title too wide: '+title)
        text(issuer,R-148,y,9.2,'DM',muted,True)
        text(credential_date(start),R-74,y,9.2,'DM',muted,True)
        text(credential_date(expiry),R,y,9.2,'DM',muted,True)
        y-=15.4 if total==2 else 17
    return y
def language(y):
    text(t('Languages','Språk')+'   /   '+p['languages'],L,y,10.2,'DMB')
    return y-18
def generate(long):
    global pdf,page,total
    total=4 if long else 2;page=0
    dest='assets/Dipesh-Pradhan-'+t('EN','NO')+(t('-Detailed','-Detaljert') if long else '')+'.pdf'
    pdf=canvas.Canvas(dest,pagesize=A4,invariant=1,pageCompression=1,lang=lang)
    pdf.setTitle('Dipesh Pradhan, PhD | '+p['title']);pdf.setAuthor('Dipesh Pradhan')
    y=header()
    if long:
        y=employers(y);y=expertise(y,6);end(language(y))
        y=header(t('Consulting at Gren Utvikling','Oppdrag via Gren Utvikling'))
        for x in gren_projects:y=project(x,y,True)
        end(y)
        y=header(t('Earlier projects','Tidligere prosjekter'))
        for x in earlier_projects:y=project(x,y,True)-8
        end(y)
        y=header(t('Education, research & credentials','Utdanning, forskning og sertifiseringer'))
        y=education(y+10)
        y=section(t('Research','Forskning'),y)
        text(t('PhD thesis','Doktoravhandling'),R,y+22,10,'DMB',blue,True,url=ct['thesis'])
        y=para(p['research'],y)-3
        for year,topic,journal,doi in p['papers']:
            text(str(year)+'   '+topic,L,y,10.1,'DMB',blue,url='https://doi.org/'+doi);y-=18
        y=certifications(y-5)
        y=section(t('Courses & training','Kurs og videreutdanning'),y-3)
        for a,b,year in p['courses']:
            y=para(year+'    '+b+'  ·  '+a,y,9.6,13)-4
        end(y)
    else:
        y=section(t('Assignments through Gren Utvikling','Oppdrag via Gren Utvikling'),y)
        for x in gren_projects:y=project(x,y,False)
        y=section(t('Technical leadership','Teknisk ledelse'),y)
        y=para(t('At Tietoevry, I introduced Kubernetes and a shared Jenkins pipeline for a department building loan software for more than 35 banks in Norway and Finland.', 'I Tietoevry innførte jeg Kubernetes og en felles leveranseløype i Jenkins i en avdeling som utviklet låneløsninger for over 35 banker i Norge og Finland.')+t(' I mentored developers and set up two forums for sharing and reviewing designs.', ' Jeg veiledet utviklere og startet to fagfora der vi diskuterte arkitektur og gjenbruk av løsninger.'),y)
        end(y)
        y=header(t('Experience & qualifications','Erfaring og kvalifikasjoner'))
        y=employers(y+10)
        y=expertise(y,3);y=education(y)
        y=certifications(y);end(language(y-2))
    pdf.save()
for lang in ('en','nb'):
    def t(a,b):return b if lang=='nb' else a
    fullmonths=t('January February March April May June July August September October November December','januar februar mars april mai juni juli august september oktober november desember').split()
    months=t('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec','jan. feb. mars apr. mai juni juli aug. sep. okt. nov. des.').split()
    p=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {profile} from './profile.mjs';console.log(JSON.stringify(profile('"+lang+"')))"]))
    ct=p['contact']
    gren_projects=[x for x in p['projects'] if x.get('via')=='Gren Utvikling']
    earlier_projects=[x for x in p['projects'] if x.get('via')!='Gren Utvikling']
    for long in (False,True):generate(long)

