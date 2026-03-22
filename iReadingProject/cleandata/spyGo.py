import urllib.request
from lxml import etree
import re
import time
from functools import reduce
import json
import random
import requests
import sys
import os
from collections import Counter
import enchant
d = enchant.Dict("en_US")

toos = ['date','goal','per','depend','evening','column','created','culturally','pardon','apart','mark','practising','previous','prime','production','programme','rate','social','spending','system','write','value','cancel','fearful','field','hit','provide','woah','zone','worst','begun','result','sale','willing','com','filing','paid','prove','rom','similar','submitted','feature','similarities','losses','particularly','popular','flying','favourite','biggest','slam','weakening','peaceful','sudden','specific','nobody','sunday','tuesday','absorbed','actually','admitted','basement','beaker','born','bringing','broke','burst','chasing','chose','developed','drove','especially','explain','forced','gazelle','glass','hall','hanging','helpless','hoping','','huh','information','labored','leg','limp','lower','married','message','perfectly','perish','power','professional','prophet','pulling','quite','refrigerator','regularly','required','respect','respected','sentence','serious','slept','somehow','substitute','surprise','swallow','tender','tiny','trip','useless','accepting','adjusting','alongside','answering','anymore','bottom','buried','caring','change','check','closing','clothes','constant','contact','deep','delight','depressed','discussion','during','eventually','fell','fine','flew','forgotten','former','gathered','glance','gotten','grow','growing','hang','happiness','helpers','horrible','hour','hug','hugged','inches','killed','kissed','lap','laughing','letting','light','machine','maple','meet','memories','moving','nice','nine','nor','ourselves','packed','pretty','process','program','promised','radio','raise','reach','real','ride','roll','rubber','scene','set','shot','six','snow','standing','stunned','surrounded','swallowed','sweat','talent','telling','tension','third','threw','tradition','trial','uncomfortable','unhappy','usually','walking','weak','wiping','wondering','word','eva','god','Instead','rob','west','york','accept','added','adult','arrived','barely','bathroom','bell','blanket','bought','choking','clear','complete','control','creating','cried','crying','dear','decay','desk','drive','easy','emotion','enjoy','entered','envy','eye','fall','familiar','favorite','finger','finish','flesh','foam','foot','forehead','full','generation','gray','grin','happen','happening','hardwood','hung','imagine','including','instead','kind','lifting','listening','lonely','lose','loving','lucky','lunch','lungs','lying','missed','missing','mourn','normal','passing','patience','physical','picked','precious','present','purpose','pushed','question','rain','reading','reason','relationship','return','senior','sent','shrugged','sick','simple','simply','sing','sixteen','soft','soul','soup','spot','stood','teaching','terrible','test','tree','true','truth','tube','unable','wanting','wear','wearing','wet','whatever','whisper','wise','wish','withered','written','rob','west','afternoon','aging','alive','already','answer','anyhow','anyone','apartment','ashamed','asking','attention','beautiful','begin','beneath','bit','blue','caught','chest','cold','comfortable','coughed','coughing','covered','dinner','does','ear','early','eat','eating','eight','embarrassed','empty','eyebrows','famous','figured','filled','floor','forgive','forward','four','glasses','goes','graduation','hibiscus','holding','hole','hope','hot','involved','jeans','kitchen','large','lay','leaned','lie','lift','lifted','loose','matter','middle','neck','newspaper','notice','number','paused','peace','perhaps','piece','play','playing','project','quiet','ran','reached','recorder','remember','remembered','rest','returned','rich','rolled','run','running','salad','self','sense','seven','shoulders','shut','sighed','sight','sixties','sleep','sleeping','slow','smiling','soon','sorry','speak','special','start','started','stay','stayed','stories','story','straight','strange','strong','studied','study','taking','thesis','thin','thirty','tissue','trouble','turned','turning','twenty','use','wait','waited','watching','wave','weakly','wife','wipe','wondered','wonderful','wore','working','wrong','yellow','yeah','afraid','dropped','fact','forget','late','list','mind','mouth','quickly','sad','skin','street','suddenly','younger','arm','dark','far','feeling','gonna','hair','learn','near','nose','nothing','outside','pain','several','shook','silence','sitting','softly','steps','touch','sometimes','age','behind','bye','coming','cry','door','everything','experience','fear','gave','gone','happened','kept','lost','mean','okay','saying','table','tape','toward','understand','almost','anything','believe','better','breath','breathing','brought','course','different','enough','front','hard','keep','live','living','lot','move','nodded','side','sit','smile','spoke','stopped','sure','talking','taught','thinking','today','try','walk','watch','well','able','again','another','any','bed','began','body','car','chair','close','doing','dying','end','ever','final','food','friend','having','hear','held','important','let','looking','morning','once','part','put','room','tell','together','tried','trying','until','whispered','window','yourself','yes','myself','sat','voice','went','away','got','house','little','talk','told','came','come','die','love','professor','saw','small','always','death','felt','knew','man','right','someone','asked','day','don','good','know','old','time','want','long','down','earlier','effort','head','helping','lives','office','party','past','place','pull','suggest','win','work','example','isn','kim','north','ten','same','chart','certain','stop','met','meaning','translated','land','split','splitting','ruling','worker','wrote','being','subject','wrote','God','losing','related','paper','poisoned','printed','printing','person','using','top','every','take','district','displace','available','call','each','face','headline','inside','million','nearly','picture','feet','made','pair','back','help','hurt','support','night','some','getting','break','big','bad','expensive','chief','majority','minister','state','why','harry','cost','couple','half','spent','open','spend','those','less','department','Chinese','month','united','states','week','mistake','most','very','report','problem','planned','planning','antic','risk','supporting','view','very','user','found','heavy','link','laugh','button','addiction','moment','black','hold','inner','shirt','twice','high','alone','reality','Thursday','really','dance','itself','stand','path','exchange','company','father','himself','five','upper','class','firm','fan','job','fixed','odd','spin','average','around','many','West','Deng','Drag','Race','drag','bar','just','recent','speech','progress','everyone','public','see','deal','extra','apply','off','seat','deny','behaviour','local','across','few','term','often','like','Office','according','rule','remain','short','human','future','point','making','money','interesting','grim','probe','favour','convicted','prose','price','onto','life','wild','turns','ice','main','world','teeth','our','left','been','major','expect','plan','won','seats','talks','leader','feared','order','chic','though','great','woman','much','non','even','now','never','decision','rather','writing','best','became','group','too','used','men','giving','idea','white','say','taken','something','role','two','first','without','air','second','both','visit','three','own','style','also','other','all','themselves','year','type','women','between','student','who','only','people','think','going','what','cut','case','son','into','way','these','through','out','cannot','which','home','year','than','more','new','said','was','how','from','such','but','there','not','with','about','the','this', 'that', 'tomorrow', 'yesterday', 'next', 'last', 'one', 'over', 'under', 'above', 'below', 'beyond', 'besides', 'except', 'among', 'along', 'for', 'except', 'because', 'due', 'before', 'after', 'ago', 'later', 'towards', 'since', 'give', 'teach', 'buy', 'lend', 'find', 'and','hand', 'leave', 'sell', 'show', 'read', 'pay', 'make', 'offer', 'build', 'pass', 'bring', 'cook', 'are', 'were', 'did', 'has', 'have', 'had', 'will', 'shall', 'would', 'should', 'can', 'could', 'may', 'might', 'must', 'shall', 'should', 'will', 'would', 'need', 'ought', 'look', 'sound', 'taste', 'smell', 'feel', 'listen', 'seem', 'appear', 'become', 'get', 'besides', 'furthermore', 'moreover', 'yet', 'still', 'however', 'nevertheless', 'else', 'otherwise', 'thus', 'hence', 'therefore', 'accordingly', 'consequently', 'when', 'while', 'as', 'although', 'that', 'where', 'you', 'him', 'they', 'them', 'she', 'her', 'your', 'his', 'itsour', 'your', 'their', 'mine', 'hers', 'its', 'ours', 'yours', 'theirs']
exclude = []

curDir = os.getcwd()
with open(os.path.join(curDir,'iReadingProject/cleandata/simpleWords.json'),'r')as fo:
    exclude = json.load(fo)
time.sleep(1)


def notSimple(word):
    if word in exclude:
        return False
    if word.endswith('ment') or word.endswith('ness'):
        word = word[0:-4]
        if word in exclude:
            return False
    if word.endswith('tion'):
        word = word[0:-4]
        if word in exclude:
            return False
        word += 't'
        if word in exclude:
            return False
        word = word[0:-1] +'e'
        if word in exclude:
            return False

    if word.endswith('ing'):
        word = word[0:-3]
        if word in exclude:
            return False
        word += 'e'
        if word in exclude:
            return False
    if word.endswith('ies'):
        word = word[0:-3]
        if word in exclude:
            return False
        word += 'y'
        if word in exclude:
            return False
    if word.endswith('es'):
        word = word[0:-2]
        if word in exclude:
            return False
        word += 'e'
        if word in exclude:
            return False
        word += 's'

    if word.endswith('ers'):
        word = word[0:-1]
        if word in exclude:
            return False
        word = word[0:-1]
        if word in exclude:
            return False
        word = word[0:-1]
        if word in exclude:
            return False
        return True

    if word.endswith('est'):
        word = word[0:-3]
        if word in exclude:
            return False
        word = word[0:-1]
        if word in exclude:
            return False

    if word.endswith('ied'):
        word = word[0:-2]
        if word in exclude:
            return False
        word += 'y'
        if word in exclude:
            return False
        return True

    if word.endswith('ted') or word.endswith('ded'):
        word = word[0:-2]
        if word in exclude:
            return False
        word = word[0:-1]
        if word in exclude:
            return False
        return True

    if word.endswith('ed'):
        word = word[0:-2]
        if word in exclude:
            return False
        word += 'e'
        if word in exclude:
            return False
        return True

    if word.endswith('s') and len(word)>3:
        word = word[0:-1]
        if word in exclude:
            return False

    if word.endswith('ly'):
        if word.endswith('ily'):
            word = word[0:-3]+'y'
            if word in exclude:
                return False
        word = word[0:-2]
        if word in exclude:
            return False
    return True


def outputWords(article):
    allWords = []
    allkeys = []
    resultDict = []
    wordlst = None
    lineNos = 0
    articlePs = article.split('\n')
    for line in articlePs:
        lineNos += 1
            #content = re.sub('[-\"\|,.)(“”]', " ",line.lower())
            #lst = content.split(' ')
        lst = re.split('\W+',line)
        lst1 = [i for i in lst if len(i)>2 and i.isalpha()]
        resultDict.extend(lst1)
            
    allLen = len(resultDict)
    wordlst = Counter(resultDict)
    dicLen = len(wordlst)

    mb = wordlst.most_common(dicLen-1)
    mbase = [item[0] for item in mb if item[0].lower() not in toos and item[0].lower()[0:-1] not in toos and item[0].lower()[0:-2] not in toos]
    mbai = sorted([i for i in mbase if i.lower()[0:-1] not in mbase][0:8])
    allWordsPre = wordlst.most_common(dicLen)
    result = []
    allwords = [item[0] for item in allWordsPre if len(item[0]) >2 and notSimple(item[0].lower()) and d.check(item[0])]
    for i in allwords:
        orw = i
        if i.endswith('ting') or i.endswith('ping') or i.endswith('ning'):
            i = i[0:-3]
            if not d.check(i):
                i = i+'e'

        if i.endswith('ings'):
            i = i[0:-4]
            if not d.check(i):
                i = i+'e'

        if i.endswith('ing'):
            i = i[0:-3]
            if not d.check(i):
                i = i+'e'

        if i.endswith('ers'):
            i = i[0:-1]
        if i.endswith('ies') or i.endswith('ied'):
            i = i[0:-3]+'y'
        if i.endswith('ded'):
            i = i[0:-2]
            if not d.check(i):
                i = i+'e'
        if i.endswith('ed'):
            su = d.suggest(i)
            le = len(i)
            for wo in su:
                if ' ' in wo:
                   wo = wo.split(' ')[0]
                if '-' in wo:
                   wo = wo.split('-')[0]
                if wo[0:le-2] == i[0:le-2] and len(wo) < le:
                     i = wo
                     break
            
        if i.endswith('s'):
            su = d.suggest(i)
            le = len(i)
            for wo in su:
                if wo[0:le-2] == i[0:le-2] and len(wo) < le:
                     i = wo
                     break

        if i in exclude:
            continue
        if d.check(i):
            result.append(i)

    print(result)
    timeTake = str(dicLen/100 + (dicLen/allLen)*7 + (len(result)/dicLen)*11+lineNos/8)[0:4] + ' Minutes'
    keykey = [i for i in mbai if i[0:-1] not in mbai]
    allkeys.extend(keykey)
    ret = {'suggestedfocus':timeTake,'wordsset':dicLen,'keywords':','.join(keykey),'toughwords':result,'allwords':allLen}
    return ret



replace_blank = re.compile('\n')
times = 0

ebasic = {}
emodel = {}
resultDict = {}
failed = []
failedbi = []
failedbei = []

curDir = os.getcwd()
with open(os.path.join(curDir,'iReadingProject/cleandata/economist.json'),'r') as fe:
    completeDict = json.load(fe)

def get_page(myword):
    html = None
    try:
        lookurl='http://www.youdao.com/w/eng/{}/#keyfrom=dict2.index'.format(myword)
        response =  urllib.request.urlopen(lookurl)
        html = response.read()
        global times
        times += 1
    except Exception as err:
        print(err,'get html error')

    return html

def get_word_explanation(html_selector,word):
    dic = []
    goodExp = '/html/body/div[1]/div[2]/div[1]/div[2]/div[2]/div[1]/div[1]/ul[1]/li'
    try:
        exp = html_selector.xpath(goodExp)
        for li in exp:
            ex = li.text
            dic.append(ex)
    except Exception as err:
        pass#print(err,'get explanation error: ',word)

    return dic

def get_parse(html_selector,word):
    parses = {}
    hanyi_xpath='/html/body/div[1]/div[2]/div[1]/div[2]/div[2]/div[2]/div[1]/div[1]/div[5]/p'
    try:
        get_hanyi=html_selector.xpath(hanyi_xpath)
        no = 0
        for item in get_hanyi:
            enp = 'span[1]/a[1]/text()'
            aa=item.xpath(enp)
            no += 1
            cnp = './text()'
            translation = item.xpath(cnp)
            translation = (''.join(translation)).strip()
            translation = translation.replace("\n", "")
            translation = translation.replace(' ','')
            ajoin = '_'.join(aa)
            parses[ajoin]=translation
    except Exception as err:
        pass#print(err,'get parses error: ',word)
    return parses

def get_prono(html_selector,word):
    dic = {}
    goodPro='/html/body/div[1]/div[2]/div[1]/div[2]/div[2]/div[1]/h2[1]/div[1]/span'
    prono=html_selector.xpath(goodPro)
    for item in prono:
        try:
            peg = item.xpath('span[1]/text()')
            dic['peg'] = peg[0]
        except Exception as err:
            pass#print(err,word,'get pronounce of English')
        try:
            pam = item.xpath('span[1]/text()')
            dic['pam'] = pam[0]
        except Exception as err:
            pass#print(err,word,'get pronounce of American')

    return dic

def remove_blank_line(arg):
    if isinstance(arg,list):
        result1 = list(map(lambda i:i.replace("\n", ""),arg))
        result = list(map(lambda i:i.replace(" ", ""),result1))
    else:
        result = 'aaaaaaaaaa'
    return result

def get_similar_transform(html_selector,word):
    dic = {}
    ulno = 1
    def get_st(ulno):
        goodpath='/html/body/div[1]/div[2]/div[1]/div[2]/div[2]/div[5]/div[1]/div[1]/ul[{}]/li'.format(ulno)
        goodli=html_selector.xpath(goodpath)
        no = 0
        for li in goodli:
            if no > 0:
                spanName = li.xpath('ul[1]/span/text()') or li.xpath('span/text()')
                if not '变形：' in spanName and not '近义词:' in spanName:
                   continue
                if '变形：' in spanName:
                    transform = li.xpath('ul[1]/p/a/text()')
                    tra = []
                    tType = li.xpath('ul[1]/p/text()')
                    tType = remove_blank_line(tType)#list(map(lambda i:i.replace("\n", ""),tType))
                    tType = [i for i in tType if i != '.' and i != '']
                    transNo = 1
                    for i in range(len(tType)):
                        pa = 'ul[1]/p[{}]/a/text()'.format(transNo)
                        transform = li.xpath(pa)
                        tra.append([tType[i],','.join(transform)])
                    dic['transform'] = tra
                  # print(','.join(transform))
                  # dic['transform'] = ','.join(transform)
                if '近义词:' in spanName:
                   similar = li.xpath('p/a/text()')
                   pass#print(','.join(similar))
                   dic['similar'] =  ','.join(similar)
            no += 1
    get_st(ulno)
    try:
        if dic['transform'] or dic['similar']:
            pass
    except Exception as err:
        pass#print(word,err)
        ulno +=1
        get_st(ulno)
    return dic

def get_eg(html_selector,word):
    dic = []
    ulno = 1#get double language
    goodpath='/html/body/div[1]/div[2]/div[1]/div[2]/div[2]/div[7]/div[1]/div[1]/ul[{}]/li'.format(ulno)
    goodli=html_selector.xpath(goodpath)
    for li in goodli:
        peg = li.xpath('p[1]/span/text()')
        for i in range(len(peg)-1):
            if peg[i]==' ' and peg[i+1] == ' ':
                 peg[i] = '<b> '+word+'</b>'
        #peg = list(map(lambda i:(i if i!=' ' else '<b>'+word+'</b>'),peg))
        pcn = li.xpath('p[2]/span/text()')
        pega = ''.join(peg)
        pcna = ''.join(pcn)
        dic.append([pega,pcna])
    return dic

def get_word_info(word):
    global resultDict
    global completeDict
    global ebasic
    global emode

    wordDict = {}
    pagehtml=get_page(word)
    selector = etree.HTML(pagehtml.decode('utf-8'))
    expl = get_word_explanation(selector,word)
    pron = get_prono(selector,word)
    if expl != []:
        emodeli = {}
        wordDict['ex'] = expl
        wordDict['pron'] = pron
        webparse = get_parse(selector,word)
        eg2 = get_eg(selector,word)
        simTransform = get_similar_transform(selector,word)
        wordDict['st'] = simTransform
        ebasic[word] = wordDict

        wordDict['wp'] = webparse
        wordDict['eg2'] = eg2

        emodeli['wp'] = webparse
        emodeli['eg2'] = eg2

        emodel[word] = emodeli
        resultDict[word] = wordDict
        completeDict[word] = wordDict
    else:
        print('get explanation failed:  ',word)
        bing_get_word(word)
        print('biying spidering ',word)

def bing_get_page(myword):
    basurl='http://cn.bing.com/dict/search?q='
    searchurl=basurl+myword
    response =  urllib.request.urlopen(searchurl)  
    html = response.read()
    return html

#获得单词释义
def bing_get_chitiao(html_selector,word):
    chitiao=[]
    hanyi_xpath='/html/body/div[1]/div/div/div[1]/div[1]/ul/li'
    get_hanyi=html_selector.xpath(hanyi_xpath)
    for item in get_hanyi:
        it=item.xpath('span')
        print(it[0].text)
        chitiao.append('%s %s'%(it[0].text,it[1].xpath('span')[0].text))
    if len(chitiao)>0:
        return chitiao
    else:
        return None
def bing_get_similar(html_selector,word):
    similar=[]
    hanyi_xpath='/html/body/div[1]/div/div/div[1]/div[1]/div[3]/div[2]/div[3]/div[1]/div[2]/a'
    get_hanyi=html_selector.xpath(hanyi_xpath)
    for item in get_hanyi:
        it=item.xpath('span')
        similar.append(it[0].text)
    if len(similar)>0:
        return ','.join(similar)
    else:
        return ""


#获得例句
def bing_get_liju(html_selector,word):
    liju=[]
    get_liju_e=html_selector.xpath('//*[@class="val_ex"]')
    get_liju_cn=html_selector.xpath('//*[@class="bil_ex"]')
    get_len=len(get_liju_e)
    for i in range(get_len):
        liju.append([get_liju_e[i].text,get_liju_cn[i].text])
    if len(liju)>0:
        return liju
    else:
        return []
def bing_get_yingbiao(html_selector,word):
    yingbiao=[]
    yingbiao_xpath='/html/body/div[1]/div/div/div[1]/div[1]/div[1]/div[2]/div'
    get_yingbiao=html_selector.xpath(yingbiao_xpath)
    for item in get_yingbiao:
        it=item.xpath('div')
        if len(it)>0:
            yingbiao.append("%s"%(it[0].text))
            yingbiao.append("%s"%(it[2].text))
    if len(yingbiao)>0:
        return yingbiao
    else:
        pass#print('bing no pronounciation: ',word)
        return [0,0]
def getWordExplanation(word):
    global resultDict
    global completeDict
    global ebasic

    try:
        getUrl = 'https://api.shanbay.com/bdc/search/?word={}'.format(word)
        res = requests.get(getUrl)
        print(getUrl)
        json_data = json.loads(res.text)
        data = json_data['data']
        print('shan bei spiring',word)
        print(data)
        filterData = {}
        filterData['pam'] = data['pronunciations']
        filterData['ex'] = [data['cn_definition']]
        getSentenceUrl = 'https://api.shanbay.com/bdc/example/?vocabulary_id={}'.format(wordId)
        # print(getSentenceUrl) 
        res2 = requests.get(getSentenceUrl)
        json_data2 = json.loads(res2.text)
        data2 = json_data2['data'][:1]
        egs = []
        if len(data2) >0:
            for i in range(len(data2)):
                eg_cn = [data2[i]['annotation'],data2[i]['translation']]
                egs.append(eg_cn)
        filterData['eg2'] = egs
        resultDict[word] = filterData
        completeDict[word] = filterData
        ebasic[word] = filterData
    except Exception as err:
        print(word,err)
        failedbei.append(word)
    finally:
        print(word)

def bing_get_word(word):
    global resultDict
    global completeDict
    global ebasic
    wordDict = {}
    #获得页面
    pagehtml=bing_get_page(word)
    selector = etree.HTML(pagehtml.decode('utf-8'))
    #单词释义
    citiao=bing_get_chitiao(selector,word)
    #单词音标及读音
    yingbiao=bing_get_yingbiao(selector,word) 
    #例句
    liju=bing_get_liju(selector,word)
    #similar = get_similar(selector,word)
    #reverse = get_reverse(selector,word)
    wordDict['ex'] = citiao
    wordDict['pron'] = {'peg':yingbiao[1],'pam':yingbiao[0]}
    wordDict['eg2'] = liju
    if citiao != None:
        print('bing get citiao',word)
        resultDict[word] = wordDict
        completeDict[word] = wordDict
        ebasic[word] = wordDict
    else:
        failed.append(word)
        print('bing faild ',word)
        
def spyWords(data, writePath):
    article = data['article']
    outJson = outputWords(article)
    wordsLst = outJson['toughwords']
    global resultDict
    global completeDict
    resultDict = {}
    print(wordsLst)
    for word in wordsLst:
        print(word)
        if len(word) <= 2:
            continue
        if word in completeDict:
            resultDict[word] = completeDict[word]
            print(word,' in dictionary!')
            continue
        try:
            get_word_info(word)
            print('youdao spidering ',word)
            time.sleep(random.random()+1.1)
            if times%20 == 0:
                time.sleep(2)
        except Exception as err:
                print(word,err)
    genDate = time.strftime('%Y-%m-%d %H:%M:%S',time.localtime(time.time()))
    
    outJson['wordsDict'] = resultDict
    outJson['article'] = article
    outJson['date'] = genDate
    outJson['title'] = data['title']
    outJson['readingIndex'] = random.sample([2,2.5,3,3.5,4,4.5,5],1)
    outJson['poster'] = data['poster']
    with open(writePath,'w')as fout:
        json.dump(outJson,fout)

if __name__ == '__main__':
    print('go...')