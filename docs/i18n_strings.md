# DONNERS language strings (copy of the project doc `donners/i18n_strings.md`)

Edit the project doc first, then copy the tables here and run:
`python3 scripts/strings_to_json.py docs/i18n_strings.md src/core/strings.json`

Sinhala and Tamil are DRAFTS until a fluent speaker checks them.

| Key | English | සිංහල (draft) | தமிழ் (draft) |
|---|---|---|---|
| common.roles | Roles | භූමිකා | பாத்திரங்கள் |
| common.simulated | Simulated AI · Sample data | අනුකරණය කළ AI · නියැදි දත්ත | உருவகப்படுத்திய AI · மாதிரித் தரவு |
| common.language | Language | භාෂාව | மொழி |
| common.theme_dark | Dark mode | අඳුරු ආකාරය | இருண்ட பயன்முறை |
| common.theme_light | Light mode | ආලෝක ආකාරය | ஒளி பயன்முறை |
| common.back | Back | ආපසු | பின் செல் |
| common.close | Close | වසන්න | மூடு |
| common.got_it | Got it | තේරුණා | புரிந்தது |
| common.read_aloud | Read aloud | හඬින් කියවන්න | உரக்கப் படி |
| common.offline | You're offline. Your changes are saved and will sync. | ඔබ නොබැඳි. ඔබේ වෙනස්කම් සුරැකී ඇත, පසුව යාවත්කාලීන වේ. | நீங்கள் இணைப்பில் இல்லை. உங்கள் மாற்றங்கள் சேமிக்கப்பட்டு பின்னர் ஒத்திசைக்கப்படும். |
| common.syncing | Back online. Syncing… | නැවත සම්බන්ධයි. යාවත්කාලීන වෙමින්… | மீண்டும் இணைப்பில். ஒத்திசைக்கிறது… |
| common.safe_by | Safe by {time} | {time} දක්වා ආරක්ෂිතයි | {time} வரை பாதுகாப்பானது |
| common.min_left | {n} min left | විනාඩි {n}ක් ඉතිරියි | {n} நிமிடம் மீதம் |
| common.allergens | Allergens (as declared) | ආසාත්මිකතා (ප්‍රකාශ කළ පරිදි) | ஒவ்வாமைப் பொருட்கள் (அறிவித்தபடி) |
| common.none | None | නැත | இல்லை |
| common.gluten | Gluten | ග්ලූටන් | குளூட்டன் |
| common.rule_note | Starting rule, to be reviewed by a food-safety expert | ආරම්භක නීතියකි, ආහාර සුරක්ෂිතතා විශේෂඥයෙකු විසින් සමාලෝචනය කළ යුතුයි | தொடக்க விதி, உணவுப் பாதுகாப்பு நிபுணர் மதிப்பாய்வு செய்ய வேண்டும் |
| ai.title | How DONNERS decides | DONNERS තීරණය කරන ආකාරය | DONNERS எப்படி முடிவு செய்கிறது |
| ai.sub | Simulated AI: rules + sample data | අනුකරණය කළ AI: නීති + නියැදි දත්ත | உருவகப்படுத்திய AI: விதிகள் + மாதிரித் தரவு |
| ai.p1 | Food safety uses fixed rules, never AI. | ආහාර සුරක්ෂිතතාවට ස්ථිර නීති පමණයි, AI නොවේ. | உணவுப் பாதுகாப்புக்கு நிலையான விதிகள் மட்டும், AI இல்லை. |
| ai.p2 | Match suggestions always show their reasons. | යෝජනා සෑම විටම හේතු පෙන්වයි. | பொருத்தப் பரிந்துரைகள் எப்போதும் காரணங்களைக் காட்டும். |
| ai.p3 | A coordinator approves every match. Kitchens can say no. | සෑම ගැළපීමක්ම සම්බන්ධීකාරකයෙකු අනුමත කරයි. කුස්සියට ප්‍රතික්ෂේප කළ හැක. | ஒவ்வொரு பொருத்தத்தையும் ஒருங்கிணைப்பாளர் அனுமதிக்கிறார். சமையலகம் மறுக்கலாம். |
| ai.p4 | All names and places in this prototype are fictional. | මෙහි ඇති සියලු නම් සහ ස්ථාන කල්පිතයි. | இதிலுள்ள பெயர்கள், இடங்கள் அனைத்தும் கற்பனையானவை. |
| k.role | Kitchen | කුස්සිය | சமையலகம் |
| k.step_offer | Offer | යෝජනාව | வழங்கல் |
| k.step_accept | Accept | පිළිගැනීම | ஏற்பு |
| k.step_handover | Handover | භාරදීම | ஒப்படைப்பு |
| k.step_receipt | Receipt | ලැබීම | பெறுதல் |
| k1.need | {n} meals needed | ආහාර වේල් {n}ක් අවශ්‍යයි | {n} உணவுகள் தேவை |
| k1.received | {n} of {total} received so far | මෙතෙක් {total}න් {n}ක් ලැබුණා | இதுவரை {total}-இல் {n} கிடைத்தது |
| k1.storage | Storage | ගබඩා කිරීම | சேமிப்பு |
| k1.open | Open today | අද විවෘතයි | இன்று திறந்திருக்கும் |
| k1.offers | Incoming offers ({n}) | ලැබෙන යෝජනා ({n}) | வரும் வழங்கல்கள் ({n}) |
| k1.new_offer | New offer | නව යෝජනාවක් | புதிய வழங்கல் |
| k1.view | View offer | යෝජනාව බලන්න | வழங்கலைப் பார் |
| k1.empty | No offers right now. We will show new food here. | දැනට යෝජනා නැත. නව ආහාර මෙහි පෙන්වයි. | இப்போது வழங்கல்கள் இல்லை. புதிய உணவு இங்கே காட்டப்படும். |
| k1.tonight | tonight | අද රෑ | இன்றிரவு |
| k1.from | From a restaurant in {area} · about {n} min away | {area} අවන්හලකින් · විනාඩි {n}ක් පමණ දුරින් | {area} உணவகத்திலிருந்து · சுமார் {n} நிமிட தூரம் |
| k2.allergens_as | Allergens as declared | ප්‍රකාශිත ආසාත්මිකතා | அறிவித்த ஒவ்வாமைப் பொருட்கள் |
| k2.min_away | {n} min away | විනාඩි {n}ක් දුරින් | {n} நிமிட தூரம் |
| k2.score_sub | Rescue Match score {n} / 100 · Simulated AI (rules + sample data) | Rescue Match ලකුණු {n} / 100 · අනුකරණය කළ AI (නීති + නියැදි දත්ත) | Rescue Match மதிப்பெண் {n} / 100 · உருவகப்படுத்திய AI (விதிகள் + மாதிரித் தரவு) |
| k3.go_back | Go back | ආපසු යන්න | திரும்பிச் செல் |
| k4.arrives_at | Arrives at {kitchen} | {kitchen} වෙත පැමිණේ | {kitchen}-க்கு வருகிறது |
| k.hot | Hot | උණුසුම් | சூடு |
| k.chilled | Chilled | ශීතල | குளிர் |
| k.community_soon | Community missions (G1) open from the Volunteer section, built by Member 03. | ප්‍රජා මෙහෙයුම් (G1) ස්වේච්ඡා කොටසින් විවෘත වේ. | சமூக இலக்குகள் (G1) தன்னார்வலர் பகுதியில் திறக்கும். |
| k.nav_home | Home | මුල් පිටුව | முகப்பு |
| k.nav_offers | Offers | යෝජනා | வழங்கல்கள் |
| k.nav_community | Community | ප්‍රජාව | சமூகம் |
| k2.passed | Passed food check | ආහාර පරීක්ෂාව සමත් | உணவுச் சோதனையில் தேர்ச்சி |
| k2.why | Why you? · Simulated AI | ඇයි ඔබ? · අනුකරණය කළ AI | ஏன் நீங்கள்? · உருவகப்படுத்திய AI |
| k2.see_score | See the score | ලකුණු බලන්න | மதிப்பெண்ணைப் பார் |
| k2.accept | Accept offer | යෝජනාව පිළිගන්න | வழங்கலை ஏற்றுக்கொள் |
| k2.cant | Can't take this | මෙය ගන්න බැහැ | இதை எடுக்க முடியாது |
| k2.score_title | Why {kitchen}? | ඇයි {kitchen}? | ஏன் {kitchen}? |
| k2.f_time | Time left before safe-by | ආරක්ෂිත කාලයට පෙර ඉතිරි කාලය | பாதுகாப்பு நேரத்துக்கு முன் மீதி நேரம் |
| k2.f_need | Your unmet need tonight | අද රෑ ඔබේ ඉතිරි අවශ්‍යතාව | இன்றிரவு உங்கள் நிறைவேறாத தேவை |
| k2.f_travel | Travel time | ගමන් කාලය | பயண நேரம் |
| k2.f_fair | Fairness (not served recently) | සාධාරණත්වය (මෑතකදී නොලැබුණු) | நியாயம் (சமீபத்தில் கிடைக்காதது) |
| k2.f_fit | Volunteer fit | ස්වේච්ඡා සේවකයාගේ ගැළපීම | தன்னார்வலர் பொருத்தம் |
| k2.score_note | Example values from sample data. Never uses ratings, speed or past distance. | නියැදි දත්ත වලින් උදාහරණ අගයන්. ශ්‍රේණිගත කිරීම්, වේගය හෝ පෙර දුර කිසිදා භාවිත නොකරයි. | மாதிரித் தரவிலிருந்து எடுத்துக்காட்டு மதிப்புகள். மதிப்பீடு, வேகம், முந்தைய தூரம் ஒருபோதும் பயன்படுத்தப்படாது. |
| k3.title | Can't take it? | ගන්න බැරිද? | எடுக்க முடியவில்லையா? |
| k3.no_penalty | That's fine. There is no penalty. | කමක් නැහැ. දඩුවමක් නැහැ. | பரவாயில்லை. எந்த தண்டனையும் இல்லை. |
| k3.ask | Tell us why so we can find a better match. | වඩා හොඳ ගැළපීමක් සොයන්න හේතුව කියන්න. | சிறந்த பொருத்தம் தேட காரணத்தைச் சொல்லுங்கள். |
| k3.r_storage | Not enough storage right now | දැන් ප්‍රමාණවත් ගබඩා ඉඩ නැහැ | இப்போது போதுமான சேமிப்பு இடம் இல்லை |
| k3.r_closed | We are closed at that time | ඒ වේලාවට අපි වසා ඇත | அந்த நேரத்தில் நாங்கள் மூடியிருப்போம் |
| k3.r_toomuch | Too much food for us today | අද අපට ආහාර වැඩියි | இன்று எங்களுக்கு உணவு அதிகம் |
| k3.r_cantuse | We can't use these items | මේ ආහාර අපට භාවිත කළ නොහැක | இந்தப் பொருட்களை எங்களால் பயன்படுத்த முடியாது |
| k3.r_other | Other reason | වෙනත් හේතුවක් | வேறு காரணம் |
| k3.next | We will offer this food to the next suitable kitchen. | මෙම ආහාර ඊළඟ සුදුසු කුස්සියට ලබා දෙනවා. | இந்த உணவை அடுத்த பொருத்தமான சமையலகத்துக்கு வழங்குவோம். |
| k3.send | Send reason and decline | හේතුව යවා ප්‍රතික්ෂේප කරන්න | காரணத்தை அனுப்பி மறு |
| k3.declined_toast | Thanks. The food is being offered to another kitchen. | ස්තූතියි. ආහාර වෙනත් කුස්සියකට ලබා දෙමින් පවතී. | நன்றி. உணவு வேறு சமையலகத்துக்கு வழங்கப்படுகிறது. |
| k4.on_way | {name} (volunteer) is on the way | {name} (ස්වේච්ඡා සේවක) එමින් සිටී | {name} (தன்னார்வலர்) வந்துகொண்டிருக்கிறார் |
| k4.waiting | Finding a volunteer | ස්වේච්ඡා සේවකයෙකු සොයමින් | தன்னார்வலரைத் தேடுகிறது |
| k4.arrives | Arrives about {time} | {time} පමණ පැමිණේ | சுமார் {time}-க்கு வருவார் |
| k4.picked | Picked up at the restaurant | අවන්හලෙන් ලබාගත්තා | உணவகத்தில் எடுக்கப்பட்டது |
| k4.on_way_step | On the way to you | ඔබ වෙත එමින් | உங்களை நோக்கி வருகிறது |
| k4.arrives_step | Arrives at your kitchen | ඔබේ කුස්සියට පැමිණේ | உங்கள் சமையலகத்துக்கு வருகிறது |
| k4.code | Handover code · show it after you see the food | භාරදීමේ කේතය · ආහාර දැක්කාට පසු පෙන්වන්න | ஒப்படைப்புக் குறியீடு · உணவைப் பார்த்த பிறகு காட்டவும் |
| k4.share_q | How will you share this food? | මෙම ආහාර බෙදන්නේ කෙසේද? | இந்த உணவை எப்படிப் பகிர்வீர்கள்? |
| k4.serve | Serve it here tonight | අද රෑ මෙහිදීම බෙදන්න | இன்றிரவு இங்கேயே பரிமாறு |
| k4.sms | Text families on our list to collect packets | අපේ ලැයිස්තුවේ පවුල්වලට පැකට් ගන්න SMS කරන්න | எங்கள் பட்டியலில் உள்ள குடும்பங்களுக்கு பொதிகளைப் பெற SMS அனுப்பு |
| k4.sms_note | One SMS to families you already help. They reply and get a private code. No names. | ඔබ දැනටමත් උදව් කරන පවුල්වලට SMS එකක්. ඔවුන් පිළිතුරු දී පෞද්ගලික කේතයක් ලබාගනී. නම් නැත. | நீங்கள் ஏற்கனவே உதவும் குடும்பங்களுக்கு ஒரு SMS. அவர்கள் பதிலளித்து தனிப்பட்ட குறியீட்டைப் பெறுவார்கள். பெயர்கள் இல்லை. |
| k4.arrived | Food arrived · go to receipt check | ආහාර ලැබුණා · ලැබීම පරීක්ෂා කරන්න | உணவு வந்தது · பெறுதல் சோதனைக்குச் செல் |
| k4.accepted_toast | Offer accepted. {name} (volunteer) has been told and is on the way. | යෝජනාව පිළිගත්තා. {name}ට (ස්වේච්ඡා සේවක) දැනුම් දුන්නා. | வழங்கல் ஏற்கப்பட்டது. {name}-க்கு (தன்னார்வலர்) தெரிவிக்கப்பட்டது. |
| k4.urgent | Only {n} minutes left | විනාඩි {n}ක් පමණයි ඉතිරි | {n} நிமிடங்கள் மட்டுமே மீதம் |
| k4.urgent_note | Keep the food hot or chill it as soon as it arrives. If it is late, the coordinator is told automatically. | ආහාර ලැබුණු වහාම උණුසුම්ව හෝ ශීතලව තබන්න. ප්‍රමාද වුවහොත් සම්බන්ධීකාරකට ස්වයංක්‍රීයව දැනුම් දෙයි. | உணவு வந்தவுடன் சூடாக அல்லது குளிர்ச்சியாக வையுங்கள். தாமதமானால் ஒருங்கிணைப்பாளருக்குத் தானாகத் தெரிவிக்கப்படும். |
| k5.title | Receipt check | ලැබීම පරීක්ෂාව | பெறுதல் சோதனை |
| k5.sub | Check each item before you accept it | පිළිගැනීමට පෙර සෑම අයිතමයක්ම පරීක්ෂා කරන්න | ஏற்பதற்கு முன் ஒவ்வொரு பொருளையும் சரிபார்க்கவும் |
| k5.summary | Accepted {a} · Rejected {r} | පිළිගත් {a} · ප්‍රතික්ෂේප {r} | ஏற்கப்பட்டது {a} · நிராகரிக்கப்பட்டது {r} |
| k5.sent | {n} sent | {n}ක් එවා ඇත | {n} அனுப்பப்பட்டது |
| k5.accepted | Accepted | පිළිගත්තා | ஏற்கப்பட்டது |
| k5.rejected | Rejected | ප්‍රතික්ෂේප කළා | நிராகரிக்கப்பட்டது |
| k5.reason | Reason for rejecting | ප්‍රතික්ෂේප කිරීමට හේතුව | நிராகரிப்பதற்கான காரணம் |
| k5.reason_pick | Choose a reason | හේතුවක් තෝරන්න | காரணத்தைத் தேர்ந்தெடுக்கவும் |
| k5.r_packaging | Packaging damaged (bag torn) | ඇසුරුම හානි වී ඇත (බෑගය ඉරී ඇත) | பொதி சேதமடைந்துள்ளது (பை கிழிந்துள்ளது) |
| k5.r_temp | Not hot or cold enough | ප්‍රමාණවත් ලෙස උණුසුම් හෝ ශීතල නැත | போதுமான சூடு அல்லது குளிர் இல்லை |
| k5.r_late | Arrived after safe-by time | ආරක්ෂිත කාලයෙන් පසු ලැබුණා | பாதுகாப்பு நேரத்துக்குப் பின் வந்தது |
| k5.r_quality | Looks or smells wrong | පෙනුම හෝ ගඳ වැරදියි | தோற்றம் அல்லது மணம் சரியில்லை |
| k5.r_count | Count is wrong | ගණන වැරදියි | எண்ணிக்கை தவறு |
| k5.need_reason | Please choose a reason for the rejected items. | ප්‍රතික්ෂේප කළ අයිතම සඳහා හේතුවක් තෝරන්න. | நிராகரித்த பொருட்களுக்கு காரணத்தைத் தேர்ந்தெடுக்கவும். |
| k5.note | Rejected items are not counted and never go to individuals. | ප්‍රතික්ෂේප කළ ආහාර ගණන් නොගනී, කිසිවෙකුට ලබා නොදේ. | நிராகரிக்கப்பட்டவை கணக்கில் எடுக்கப்படாது, எவருக்கும் வழங்கப்படாது. |
| k5.confirm | Confirm receipt | ලැබීම තහවුරු කරන්න | பெறுதலை உறுதிப்படுத்து |
| k5.confirm_q | Confirm receipt? | ලැබීම තහවුරු කරනවාද? | பெறுதலை உறுதிப்படுத்தவா? |
| k5.confirm_note | Only accepted food counts and can be shared. | පිළිගත් ආහාර පමණක් ගණන් ගනී, බෙදිය හැක. | ஏற்கப்பட்ட உணவு மட்டுமே கணக்கிடப்படும், பகிரலாம். |
| k5.points_note | {name}, the volunteer, gets +10 points when you confirm | ඔබ තහවුරු කළ විට ස්වේච්ඡා සේවක {name}ට ලකුණු +10ක් | நீங்கள் உறுதிப்படுத்தும்போது தன்னார்வலர் {name}-க்கு +10 புள்ளிகள் |
| k5.yes | Yes, confirm receipt | ඔව්, තහවුරු කරන්න | ஆம், உறுதிப்படுத்து |
| k5.edit | Go back and edit | ආපසු ගොස් වෙනස් කරන්න | திரும்பிச் சென்று திருத்து |
| k5.saved_toast | Receipt saved. {name} (volunteer) +10 points · Dehiwala mission {n} / {target} confirmed. | ලැබීම සුරැකුණා. {name} (ස්වේච්ඡා සේවක) +10 ලකුණු · දෙහිවල මෙහෙයුම {target}න් {n} තහවුරුයි | பெறுதல் சேமிக்கப்பட்டது. {name} (தன்னார்வலர்) +10 புள்ளிகள் · தெஹிவளை இலக்கு {n} / {target} உறுதி |
| k5.saved_pending | Receipt saved. {name} (volunteer) gets +10 points once both sides confirm the handover. | ලැබීම සුරැකුණා. දෙපාර්ශවයම තහවුරු කළ පසු {name}ට (ස්වේච්ඡා සේවක) ලකුණු +10ක්. | பெறுதல் சேமிக்கப்பட்டது. இரு தரப்பும் உறுதிப்படுத்தியதும் {name}-க்கு (தன்னார்வலர்) +10 புள்ளிகள். |
| sms.how_many | How many packets? Reply 1, 2 or 3. | පැකට් කීයක් ඕනෑද? 1, 2 හෝ 3 යවන්න. | எத்தனை பொதிகள்? 1, 2 அல்லது 3 அனுப்பவும். |
| k42.title | Share privately | පෞද්ගලිකව බෙදන්න | தனிப்பட்ட முறையில் பகிர் |
| k42.sub | SMS to your kitchen's own list. Accepted food only. | ඔබේ කුස්සියේම ලැයිස්තුවට SMS. පිළිගත් ආහාර පමණයි. | உங்கள் சமையலகத்தின் சொந்தப் பட்டியலுக்கு SMS. ஏற்கப்பட்ட உணவு மட்டும். |
| k42.privacy | No names, no photos. People reply 1 and get a private code. | නම් නැත, ඡායාරූප නැත. 1 යවා පෞද්ගලික කේතයක් ලබාගනී. | பெயர்கள் இல்லை, புகைப்படங்கள் இல்லை. 1 அனுப்பி தனிப்பட்ட குறியீடு பெறுவார்கள். |
| k42.send | Send SMS to the {n} families on my list | මගේ ලැයිස්තුවේ පවුල් {n}ට SMS යවන්න | என் பட்டியலில் உள்ள {n} குடும்பங்களுக்கு SMS அனுப்பு |
| k42.sent_toast | SMS sent to the {n} families on your list. Their pickup codes appear under Pickups tonight. | ඔබේ ලැයිස්තුවේ පවුල් {n}ට SMS යැව්වා. ඔවුන්ගේ කේත අද රෑ ලබාගැනීම් යටතේ පෙන්වයි. | உங்கள் பட்டியலில் உள்ள {n} குடும்பங்களுக்கு SMS அனுப்பப்பட்டது. அவர்களின் குறியீடுகள் இன்றிரவு பெறுதல்கள் கீழ் தோன்றும். |
| k42.reserved | {n} of {total} packets reserved | පැකට් {total}න් {n}ක් වෙන් කර ඇත | {total}-இல் {n} பொதிகள் முன்பதிவு |
| k42.serve_done | Saved. Serve the accepted food tonight at the kitchen. | සුරැකුණා. පිළිගත් ආහාර අද රෑ කුස්සියේදී බෙදන්න. | சேமிக்கப்பட்டது. ஏற்கப்பட்ட உணவை இன்றிரவு சமையலகத்தில் பரிமாறுங்கள். |
| k42.sms_one | 1 SMS · {n} of 160 characters | SMS 1 · අක්ෂර 160න් {n} | 1 SMS · 160-இல் {n} எழுத்துகள் |
| k42.sms_many | {parts} SMS · Unicode, 67 characters per part | SMS {parts} · Unicode, කොටසකට අක්ෂර 67 | {parts} SMS · Unicode, ஒரு பகுதிக்கு 67 எழுத்துகள் |
| sms.offer | DONNERS: Food packets at {kitchen} tonight {from}-{to}. Reply 1 to reserve. | DONNERS: අද රෑ {from}-{to} {kitchen} එකේ කෑම පැකට් ලැබෙනවා. වෙන් කරගන්න 1 යවන්න. | DONNERS: இன்று இரவு {from}-{to} {kitchen}-ல் உணவுப் பொதிகள் உள்ளன. முன்பதிவு செய்ய 1 அனுப்பவும். |
| sms.reserved | {n} packets reserved. Show code {code} at {kitchen}, {from}-{to}. No name needed. | පැකට් {n}ක් වෙන් කළා. {from}-{to} අතර {kitchen} එකේදී කේතය {code} පෙන්වන්න. නම අවශ්‍ය නැහැ. | {n} பொதிகள் முன்பதிவு. {from}-{to} இடையே {kitchen}-இல் குறியீடு {code} காட்டுங்கள். பெயர் தேவையில்லை. |
| sms.none_left | Sorry, all packets are reserved. We will SMS you next time. | සමාවන්න, සියලු පැකට් වෙන් වී ඇත. ඊළඟ වතාවේ SMS කරනවා. | மன்னிக்கவும், எல்லா பொதிகளும் முன்பதிவாகிவிட்டன. அடுத்த முறை SMS அனுப்புவோம். |
| r1.title | Basic phone | සාමාන්‍ය දුරකථනය | சாதாரண தொலைபேசி |
| r1.sub | Reserve by SMS. No app, no internet. | SMS මගින් වෙන් කරන්න. ඇප් හෝ අන්තර්ජාලය අවශ්‍ය නැත. | SMS மூலம் முன்பதிவு. செயலியோ இணையமோ தேவையில்லை. |
| r1.step1 | The kitchen's SMS arrives | කුස්සියේ SMS එක ලැබේ | சமையலகத்தின் SMS வருகிறது |
| r1.step2 | Harini replies 1 | හරිනි 1 යවයි | ஹரிணி 1 அனுப்புகிறார் |
| r1.step3 | She gets a private code | ඇයට පෞද්ගලික කේතයක් ලැබේ | அவருக்கு தனிப்பட்ட குறியீடு கிடைக்கிறது |
| r1.no_sms | No SMS yet. The kitchen has not shared food. (Demo: open the Kitchen portal and share food first.) | තවම SMS නැත. කුස්සිය ආහාර බෙදා නැත. (ආදර්ශනය: පළමුව කුස්සිය කොටසෙන් ආහාර බෙදන්න.) | இன்னும் SMS இல்லை. சமையலகம் உணவைப் பகிரவில்லை. (டெமோ: முதலில் சமையலகப் பகுதியில் உணவைப் பகிருங்கள்.) |
| r.role | Recipient | ලබන්නා | பெறுநர் |
| r2.title | Food near you | ඔබ අසල ආහාර | உங்கள் அருகில் உணவு |
| r2.sub | Shared privately by {kitchen} | {kitchen} විසින් පෞද්ගලිකව බෙදයි | {kitchen} தனிப்பட்ட முறையில் பகிர்கிறது |
| r2.available | Available tonight | අද රෑ ලබාගත හැක | இன்றிரவு கிடைக்கும் |
| r2.left | {n} left | {n}ක් ඉතිරියි | {n} மீதம் |
| r2.pickup | Pick up | ලබාගන්න | எடுத்துக்கொள்ளும் நேரம் |
| r2.privacy | We never ask for your name or show it to anyone. | අපි කිසිදා ඔබේ නම අහන්නේ නැහැ, කාටවත් පෙන්වන්නේ නැහැ. | உங்கள் பெயரை நாங்கள் ஒருபோதும் கேட்பதில்லை, யாருக்கும் காட்டுவதில்லை. |
| r2.reserve | Reserve food | ආහාර වෙන් කරන්න | உணவை முன்பதிவு செய் |
| r2.empty | No food shared near you right now. Kitchens will SMS you when there is. | දැනට ඔබ අසල ආහාර නැත. ඇති විට කුස්සි SMS කරයි. | இப்போது உங்கள் அருகில் உணவு இல்லை. இருக்கும்போது சமையலகங்கள் SMS அனுப்பும். |
| r3.title | Reserve privately | පෞද්ගලිකව වෙන් කරන්න | தனிப்பட்ட முறையில் முன்பதிவு |
| r3.how_many | How many packets do you need? | ඔබට පැකට් කීයක් අවශ්‍යද? | உங்களுக்கு எத்தனை பொதிகள் வேண்டும்? |
| r3.packets | Packets | පැකට් | பொதிகள் |
| r3.reserve_n | Reserve {n} packets | පැකට් {n}ක් වෙන් කරන්න | {n} பொதிகளை முன்பதிவு செய் |
| r3.help_q | No smartphone, or need help? | ස්මාර්ට් ෆෝන් නැද්ද, නැත්නම් උදව් ඕනෑද? | ஸ்மார்ட்போன் இல்லையா, அல்லது உதவி வேண்டுமா? |
| r3.help | Call or visit {kitchen}. They can reserve for you. | {kitchen} අමතන්න හෝ යන්න. ඔවුන් ඔබ වෙනුවෙන් වෙන් කරයි. | {kitchen}-ஐ அழையுங்கள் அல்லது செல்லுங்கள். அவர்கள் உங்களுக்காக முன்பதிவு செய்வார்கள். |
| r3.ask_kitchen | Ask the kitchen to reserve for me | මා වෙනුවෙන් වෙන් කරන්න කුස්සියෙන් ඉල්ලන්න | எனக்காக முன்பதிவு செய்ய சமையலகத்தைக் கேள் |
| r3.asked_toast | The kitchen will keep {n} packets for you. Show code {code}. | කුස්සිය ඔබ වෙනුවෙන් පැකට් {n}ක් තබයි. කේතය {code} පෙන්වන්න. | சமையலகம் உங்களுக்காக {n} பொதிகளை வைத்திருக்கும். குறியீடு {code} காட்டவும். |
| r3.privacy | No name needed. You only get a pickup code. | නම අවශ්‍ය නැත. ඔබට ලැබෙන්නේ ලබාගැනීමේ කේතයක් පමණයි. | பெயர் தேவையில்லை. உங்களுக்கு ஒரு குறியீடு மட்டும் கிடைக்கும். |
| r4.title | You're all set | සියල්ල සූදානම් | எல்லாம் தயார் |
| r4.code | Your pickup code | ඔබේ ලබාගැනීමේ කේතය | உங்கள் பெறுதல் குறியீடு |
| r4.show | Show this code at the kitchen. No need to give your name. | මෙම කේතය කුස්සියේදී පෙන්වන්න. ඔබේ නම කීමට අවශ්‍ය නැත. | இந்தக் குறியீட்டை சமையலகத்தில் காட்டுங்கள். உங்கள் பெயர் தேவையில்லை. |
| r4.place | Place | ස්ථානය | இடம் |
| r4.time | Time | වේලාව | நேரம் |
| r4.food | Food | ආහාර | உணவு |
| r4.tonight | Tonight {from} – {to} | අද රෑ {from} – {to} | இன்றிரவு {from} – {to} |
| r4.packets_of | {n} × {food} | {food} × {n} | {food} × {n} |
| r4.collected | I've collected my food | මට ආහාර ලැබුණා | என் உணவைப் பெற்றேன் |
| r4.none | You have no pickup code right now. | ඔබට දැනට ලබාගැනීමේ කේතයක් නැත. | உங்களிடம் இப்போது பெறும் குறியீடு இல்லை. |
| r4.lang_title | Choose your language | ඔබේ භාෂාව තෝරන්න | உங்கள் மொழியைத் தேர்ந்தெடுக்கவும் |
| r4.lang_note | The whole app and your SMS switch together. | සම්පූර්ණ ඇප් එක සහ ඔබේ SMS එකට මාරු වේ. | முழு செயலியும் உங்கள் SMS-உம் ஒன்றாக மாறும். |
| r5.title | Did you get your food? | ඔබට ආහාර ලැබුණාද? | உங்களுக்கு உணவு கிடைத்ததா? |
| r5.yes | Yes, I got it | ඔව්, ලැබුණා | ஆம், கிடைத்தது |
| r5.report | Report a problem privately | ගැටලුවක් පෞද්ගලිකව දැනුම් දෙන්න | பிரச்சினையைத் தனிப்பட்ட முறையில் தெரிவி |
| r5.what | What went wrong? | මොකක්ද වැරදුණේ? | என்ன தவறு நடந்தது? |
| r5.p_missing | Food was not there | ආහාර එහි තිබුණේ නැහැ | உணவு அங்கு இல்லை |
| r5.p_unsafe | Food looked or smelled unsafe | ආහාරයේ පෙනුම හෝ ගඳ අනාරක්ෂිත බව පෙනුණා | உணவு பாதுகாப்பற்றதாகத் தோன்றியது அல்லது மணத்தது |
| r5.p_other | Something else | වෙනත් දෙයක් | வேறு ஏதாவது |
| r5.send | Send privately | පෞද්ගලිකව යවන්න | தனிப்பட்ட முறையில் அனுப்பு |
| r5.privacy | Only the DONNERS coordinator sees reports. Your name is never shared. | වාර්තා දකින්නේ DONNERS සම්බන්ධීකාරක පමණයි. ඔබේ නම කිසිදා බෙදා නොගනී. | அறிக்கைகளை DONNERS ஒருங்கிணைப்பாளர் மட்டுமே பார்ப்பார். உங்கள் பெயர் ஒருபோதும் பகிரப்படாது. |
| r5.sent_toast | Sent privately. Only the coordinator sees it. | පෞද්ගලිකව යැව්වා. දකින්නේ සම්බන්ධීකාරක පමණයි. | தனிப்பட்ட முறையில் அனுப்பப்பட்டது. ஒருங்கிணைப்பாளர் மட்டுமே பார்ப்பார். |
| r5.thanks | Thank you. Enjoy your meal. | ස්තූතියි. ආහාරය රස විඳින්න. | நன்றி. உணவை அனுபவியுங்கள். |
| food.rice | Rice and curry | බත් සහ කරි | சோறு கறி |
| food.rice_packet | Rice and curry packet | බත් පැකට් | சோறு கறி பொதி |
| food.rice_n | {n} rice and curry packets | බත් පැකට් {n} | {n} சோறு கறி பொதிகள் |
| food.bread_n | {n} bread rolls | පාන් රෝල් {n} | {n} ரொட்டி ரோல்கள் |
| common.draft_lang | Sinhala draft · to be checked by a fluent speaker | සිංහල කෙටුම්පත · චතුර කථිකයෙකු විසින් පරීක්ෂා කළ යුතුයි | தமிழ் வரைவு · சரளமாகப் பேசுபவர் சரிபார்க்க வேண்டும் |
| food.bread | Bread rolls | පාන් රෝල් | ரொட்டி ரோல்கள் |
| k4.serve_help | People eat the food at the kitchen. | ආහාර කුස්සියේදීම අනුභව කරයි. | உணவு சமையலகத்திலேயே உண்ணப்படும். |
| k.nav_today | Today | අද | இன்று |
| k.today_none | Nothing in progress right now. | දැනට කිසිවක් සිදු නොවේ. | இப்போது எதுவும் நடைபெறவில்லை. |
| k1.left | {n} meals still needed | තවත් ආහාර වේල් {n}ක් අවශ්‍යයි | இன்னும் {n} உணவுகள் தேவை |
| k1.covered | Tonight's meals are covered | අද රෑ ආහාර වේල් සම්පූර්ණයි | இன்றிரவு உணவுகள் போதுமானவை |
| k1.received_meals | {n} of {total} meals received | ආහාර වේල් {total}න් {n}ක් ලැබුණා | {total}-இல் {n} உணவுகள் கிடைத்தன |
| k1.extras | Extras received: {list} | ලැබුණු අමතර දෑ: {list} | கிடைத்த கூடுதல் பொருட்கள்: {list} |
| k1.edit | Edit tonight's details | අද රෑ විස්තර වෙනස් කරන්න | இன்றிரவு விவரங்களைத் திருத்து |
| k1.people | People to feed tonight | අද රෑ කෑම දිය යුතු පිරිස | இன்றிரவு உணவளிக்க வேண்டியவர்கள் |
| k1.extra_portions | Extra portions for bigger appetites | වැඩිපුර කන අයට අමතර කොටස් | அதிகம் உண்பவர்களுக்கு கூடுதல் பங்குகள் |
| k1.extra_help | Some people need more than one portion. Add extras so nobody goes hungry. | සමහරුන්ට කොටසකට වඩා අවශ්‍යයි. කිසිවෙකු බඩගින්නේ නොසිටින්න අමතර එක් කරන්න. | சிலருக்கு ஒரு பங்குக்கு மேல் தேவை. யாரும் பசியோடு இருக்காமல் கூடுதல் சேர்க்கவும். |
| k1.total | Meals needed tonight: {n} | අද රෑ අවශ්‍ය ආහාර වේල්: {n} | இன்றிரவு தேவையான உணவுகள்: {n} |
| k1.storage_help | Untick if a fridge or warmer is not working tonight. You will only get food you can store safely. | ශීතකරණයක් හෝ උණුසුම් කරනයක් අද වැඩ නොකරයි නම් ඉවත් කරන්න. ඔබට ලැබෙන්නේ ආරක්ෂිතව තැබිය හැකි ආහාර පමණයි. | குளிர்சாதனம் அல்லது சூடாக்கி இன்று வேலை செய்யவில்லை என்றால் நீக்கவும். பாதுகாப்பாக வைக்கக்கூடிய உணவு மட்டுமே வரும். |
| k1.open_from | Open from | විවෘත වන්නේ | திறக்கும் நேரம் |
| k1.open_to | Open until | වසන්නේ | மூடும் நேரம் |
| k1.save | Save | සුරකින්න | சேமி |
| k1.saved | Saved. New offers will use these details. | සුරැකුණා. නව යෝජනා මෙම විස්තර භාවිත කරයි. | சேமிக்கப்பட்டது. புதிய வழங்கல்கள் இந்த விவரங்களைப் பயன்படுத்தும். |
| k1.how_title | How it works | මෙය ක්‍රියා කරන ආකාරය | இது எப்படி வேலை செய்கிறது |
| k1.how_1 | A restaurant offers spare food. | අවන්හලක් ඉතිරි ආහාර ලබා දෙයි. | ஓர் உணவகம் மீதமுள்ள உணவை வழங்குகிறது. |
| k1.how_2 | You accept it, or say no (no penalty). | ඔබ එය පිළිගන්නවා, නැත්නම් බැහැ කියනවා (දඩුවමක් නැත). | நீங்கள் ஏற்கிறீர்கள், அல்லது மறுக்கிறீர்கள் (தண்டனை இல்லை). |
| k1.how_3 | A volunteer collects it from the restaurant and brings it here. Show them your code. | ස්වේච්ඡා සේවකයෙක් එය අවන්හලෙන් රැගෙන මෙහි ගෙනෙයි. ඔබේ කේතය පෙන්වන්න. | ஒரு தன்னார்வலர் உணவகத்திலிருந்து எடுத்து இங்கே கொண்டு வருவார். உங்கள் குறியீட்டைக் காட்டுங்கள். |
| k1.how_4 | Check each item. Keep only what is safe. | සෑම අයිතමයක්ම පරීක්ෂා කරන්න. ආරක්ෂිත දේ පමණක් තබාගන්න. | ஒவ்வொரு பொருளையும் சரிபாருங்கள். பாதுகாப்பானதை மட்டும் வைத்திருங்கள். |
| k1.how_5 | Serve it here, or text families to collect. | මෙහිදී බෙදන්න, නැත්නම් පවුල්වලට ගන්න SMS කරන්න. | இங்கே பரிமாறுங்கள், அல்லது குடும்பங்கள் பெற SMS அனுப்புங்கள். |
| k1.how_hide | Got it, hide this | තේරුණා, සඟවන්න | புரிந்தது, மறை |
| k1.done | Done today | අද අවසන් කළ | இன்று முடிந்தவை |
| k1.done_line | {meals} meals + {extras} extras accepted · {how} | ආහාර වේල් {meals} + අමතර {extras} පිළිගත්තා · {how} | {meals} உணவுகள் + {extras} கூடுதல் ஏற்கப்பட்டன · {how} |
| k1.how_served | served here | මෙහිදී බෙදුවා | இங்கே பரிமாறப்பட்டது |
| k1.how_sms | shared by SMS | SMS මගින් බෙදුවා | SMS மூலம் பகிரப்பட்டது |
| k1.how_notyet | not shared yet | තවම බෙදා නැත | இன்னும் பகிரப்படவில்லை |
| k1.current | In progress | සිදුවෙමින් පවතී | நடைபெறுகிறது |
| k2.storage_warn | This food needs {type} storage, but you turned it off for tonight. Accept only if you can keep it safe. | මෙම ආහාරයට {type} ගබඩාවක් අවශ්‍යයි, නමුත් ඔබ අද රෑට එය අක්‍රිය කළා. ආරක්ෂිතව තැබිය හැකි නම් පමණක් පිළිගන්න. | இந்த உணவுக்கு {type} சேமிப்பு தேவை, ஆனால் இன்றிரவு அதை அணைத்துள்ளீர்கள். பாதுகாப்பாக வைக்க முடிந்தால் மட்டும் ஏற்கவும். |
| k3.other_label | Tell us the reason | හේතුව කියන්න | காரணத்தைச் சொல்லுங்கள் |
| k3.other_need | Please type a reason. | කරුණාකර හේතුවක් ටයිප් කරන්න. | தயவுசெய்து காரணத்தை எழுதவும். |
| k42.back_home | Back to kitchen home | කුස්සියේ මුල් පිටුවට | சமையலக முகப்புக்குத் திரும்பு |
| k42.serve_text | The accepted food will be served at your kitchen tonight. No SMS is sent. | පිළිගත් ආහාර අද රෑ ඔබේ කුස්සියේදී බෙදනු ඇත. SMS යවන්නේ නැත. | ஏற்கப்பட்ட உணவு இன்றிரவு உங்கள் சமையலகத்தில் பரிமாறப்படும். SMS அனுப்பப்படாது. |
| k42.pickups | Pickups tonight | අද රෑ ලබාගැනීම් | இன்றிரவு பெறுதல்கள் |
| k42.pickups_help | People show their code. Tap Collected when you hand over the food. Codes only, no names. | අය තම කේතය පෙන්වයි. ආහාර දුන් විට 'ලබාගත්තා' ඔබන්න. කේත පමණයි, නම් නැත. | மக்கள் தங்கள் குறியீட்டைக் காட்டுவார்கள். உணவைக் கொடுத்ததும் 'பெற்றனர்' அழுத்தவும். குறியீடுகள் மட்டும், பெயர்கள் இல்லை. |
| k42.pickups_none | No reservations yet. They appear here when people reply. | තවම වෙන් කිරීම් නැත. අය පිළිතුරු දුන් විට මෙහි පෙනේ. | இன்னும் முன்பதிவுகள் இல்லை. மக்கள் பதிலளிக்கும்போது இங்கே தோன்றும். |
| k42.code | Code {code} | කේතය {code} | குறியீடு {code} |
| k42.via_sms | by SMS | SMS මගින් | SMS மூலம் |
| k42.via_web | online | අන්තර්ජාලයෙන් | இணையம் மூலம் |
| k42.via_kitchen | asked the kitchen | කුස්සියෙන් ඉල්ලුවා | சமையலகத்திடம் கேட்டார் |
| k42.mark | Collected | ලබාගත්තා | பெற்றனர் |
| k42.collected | Collected ✓ | ලබාගත්තා ✓ | பெற்றனர் ✓ |
| k42.collected_toast | Code {code} marked as collected. | කේතය {code} ලබාගත් ලෙස සටහන් කළා. | குறியீடு {code} பெற்றதாகக் குறிக்கப்பட்டது. |
| k1.done_collected | {c} of {r} reserved packets collected | වෙන් කළ පැකට් {r}න් {c}ක් ලබාගත්තා | முன்பதிவு செய்த {r} பொதிகளில் {c} பெறப்பட்டன |
| r1.go_kitchen | Go to the Kitchen portal | කුස්සිය කොටසට යන්න | சமையலகப் பகுதிக்குச் செல் |
| r.needs | My food needs | මගේ ආහාර අවශ්‍යතා | என் உணவுத் தேவைகள் |
| r.needs_sub | Tick what you cannot eat. We will warn you about food that contains it. | ඔබට කෑ නොහැකි දේ තෝරන්න. ඒවා ඇති ආහාර ගැන අපි අවවාද කරන්නෙමු. | உங்களால் உண்ண முடியாதவற்றைத் தேர்ந்தெடுக்கவும். அவை உள்ள உணவு பற்றி எச்சரிப்போம். |
| r.needs_private | Saved only on this phone. Never sent to DONNERS or the kitchen. | මෙම දුරකථනයේ පමණක් සුරැකේ. DONNERS හෝ කුස්සියට කිසිදා නොයවයි. | இந்தத் தொலைபேசியில் மட்டும் சேமிக்கப்படும். DONNERS அல்லது சமையலகத்துக்கு ஒருபோதும் அனுப்பப்படாது. |
| r.needs_save | Save my food needs | මගේ ආහාර අවශ්‍යතා සුරකින්න | என் உணவுத் தேவைகளைச் சேமி |
| r.needs_saved | Saved on this phone only. | මෙම දුරකථනයේ පමණක් සුරැකුණා. | இந்தத் தொலைபேசியில் மட்டும் சேமிக்கப்பட்டது. |
| r.needs_count | {n} set | {n}ක් සකසා ඇත | {n} அமைக்கப்பட்டது |
| r.a_gluten | Gluten (wheat) | ග්ලූටන් (තිරිඟු) | குளூட்டன் (கோதுமை) |
| r.a_milk | Milk | කිරි | பால் |
| r.a_egg | Egg | බිත්තර | முட்டை |
| r.a_nuts | Nuts | ඇට වර්ග | கொட்டைகள் |
| r.a_seafood | Fish and seafood | මාළු සහ මුහුදු ආහාර | மீன் மற்றும் கடல் உணவு |
| r.a_soy | Soy | සෝයා | சோயா |
| r.warn | Contains {list}. You said you avoid this. | {list} අඩංගුයි. ඔබ මෙය වළකින බව කීවා. | {list} உள்ளது. இதைத் தவிர்ப்பதாகச் சொன்னீர்கள். |
| r2.where | Pick up at {kitchen}, {area} | {kitchen}, {area} හිදී ලබාගන්න | {kitchen}, {area}-இல் பெற்றுக்கொள்ளுங்கள் |
| r4.release | Can't come? Release my packets | එන්න බැරිද? මගේ පැකට් නිදහස් කරන්න | வர முடியவில்லையா? என் பொதிகளை விடுவி |
| r4.release_help | Someone else can have them. No problem, no penalty. | වෙනත් කෙනෙකුට ලබාගත හැක. ගැටලුවක් නැත, දඩුවමක් නැත. | வேறொருவர் பெறலாம். பிரச்சினை இல்லை, தண்டனை இல்லை. |
| r4.released_toast | Released. Thank you, someone else can have this food now. | නිදහස් කළා. ස්තූතියි, දැන් වෙනත් කෙනෙකුට මෙම ආහාර ලැබිය හැක. | விடுவிக்கப்பட்டது. நன்றி, இப்போது வேறொருவர் இந்த உணவைப் பெறலாம். |
| r4.collected_by_kitchen | The kitchen marked your food as collected. | ඔබේ ආහාර ලබාගත් ලෙස කුස්සිය සටහන් කළා. | உங்கள் உணவு பெறப்பட்டதாகச் சமையலகம் குறித்தது. |
| r.nav_food | Food | ආහාර | உணவு |
| r.nav_code | My code | මගේ කේතය | என் குறியீடு |
| r0.title | Welcome | සාදරයෙන් පිළිගනිමු | வரவேற்கிறோம் |
| r0.sub | Free food shared privately by kitchens near you. No name, no account. | ඔබ අසල කුස්සි පෞද්ගලිකව බෙදන නොමිලේ ආහාර. නමක් හෝ ගිණුමක් අවශ්‍ය නැත. | உங்கள் அருகிலுள்ள சமையலகங்கள் தனிப்பட்ட முறையில் பகிரும் இலவச உணவு. பெயர் இல்லை, கணக்கு இல்லை. |
| r0.food | {n} kinds of food available tonight | අද රෑ ආහාර වර්ග {n}ක් ලබාගත හැක | இன்றிரவு {n} வகை உணவு கிடைக்கும் |
| r0.kitchens | My kitchens and area | මගේ කුස්සි සහ ප්‍රදේශය | என் சமையலகங்கள் மற்றும் பகுதி |
| r0.no_kitchens | No kitchens chosen yet | තවම කුස්සි තෝරා නැත | இன்னும் சமையலகங்கள் தேர்ந்தெடுக்கப்படவில்லை |
| r0.needs_none | Nothing set | කිසිවක් සකසා නැත | எதுவும் அமைக்கப்படவில்லை |
| r0.private | Nothing about you is stored by DONNERS. Your choices stay on this phone. | DONNERS ඔබ ගැන කිසිවක් ගබඩා නොකරයි. ඔබේ තේරීම් මෙම දුරකථනයේ පමණක් තිබේ. | DONNERS உங்களைப் பற்றி எதையும் சேமிப்பதில்லை. உங்கள் தேர்வுகள் இந்தத் தொலைபேசியில் மட்டுமே இருக்கும். |
| r0.sms_hint | No internet? Reserve by SMS from any phone | අන්තර්ජාලය නැද්ද? ඕනෑම දුරකථනයකින් SMS මගින් වෙන් කරන්න | இணையம் இல்லையா? எந்தத் தொலைபேசியிலிருந்தும் SMS மூலம் முன்பதிவு செய்யுங்கள் |
| rk.sub | Choose which kitchens' food you want to see. Saved only on this phone. | ඔබට පෙනිය යුතු කුස්සිවල ආහාර තෝරන්න. මෙම දුරකථනයේ පමණක් සුරැකේ. | எந்தச் சமையலகங்களின் உணவைப் பார்க்க வேண்டும் எனத் தேர்ந்தெடுக்கவும். இந்தத் தொலைபேசியில் மட்டும் சேமிக்கப்படும். |
| rk.area | My area | මගේ ප්‍රදේශය | என் பகுதி |
| rk.which | Kitchens I want food from | මට ආහාර ගත යුතු කුස්සි | நான் உணவு பெற விரும்பும் சமையலகங்கள் |
| rk.near | near you | ඔබ අසල | உங்கள் அருகில் |
| r2.other_kitchens | Food is shared by other kitchens. Change my kitchens | වෙනත් කුස්සි ආහාර බෙදයි. මගේ කුස්සි වෙනස් කරන්න | மற்ற சமையலகங்கள் உணவைப் பகிர்கின்றன. என் சமையலகங்களை மாற்று |
| k42.families | Goes to the {n} families on your list, each in their own language. Everyone who replies gets their own code. | ඔබේ ලැයිස්තුවේ පවුල් {n}ට, එක් එක් අයගේ භාෂාවෙන් යවයි. පිළිතුරු දෙන සෑම කෙනෙකුටම වෙනම කේතයක් ලැබේ. | உங்கள் பட்டியலில் உள்ள {n} குடும்பங்களுக்கு, ஒவ்வொருவரின் மொழியிலும் அனுப்பப்படும். பதிலளிக்கும் ஒவ்வொருவருக்கும் தனிக் குறியீடு கிடைக்கும். |
| k42.walkin | Reserve for someone who called or walked in | ඇමතූ හෝ පැමිණි කෙනෙකු වෙනුවෙන් වෙන් කරන්න | அழைத்த அல்லது நேரில் வந்தவருக்காக முன்பதிவு செய் |
| k42.walkin_help | For people with no phone. Tell them the code; no name is needed. | දුරකථනයක් නැති අය සඳහා. ඔවුන්ට කේතය කියන්න; නමක් අවශ්‍ය නැත. | தொலைபேசி இல்லாதவர்களுக்கு. குறியீட்டை அவர்களிடம் சொல்லுங்கள்; பெயர் தேவையில்லை. |
| k42.walkin_save | Reserve {n} packets | පැකට් {n}ක් වෙන් කරන්න | {n} பொதிகளை முன்பதிவு செய் |
| k42.walkin_done | Reserved. Tell them their code: {code}. | වෙන් කළා. ඔවුන්ට කේතය කියන්න: {code}. | முன்பதிவு செய்யப்பட்டது. அவர்களின் குறியீட்டைச் சொல்லுங்கள்: {code}. |
| food.rice_1 | 1 rice and curry packet | බත් පැකට් 1 | 1 சோறு கறி பொதி |
| food.bread_1 | 1 bread roll | පාන් රෝල් 1 | 1 ரொட்டி ரோல் |
| r3.reserve_1 | Reserve 1 packet | පැකට් 1ක් වෙන් කරන්න | 1 பொதியை முன்பதிவு செய் |
| k42.walkin_save_1 | Reserve 1 packet | පැකට් 1ක් වෙන් කරන්න | 1 பொதியை முன்பதிவு செய் |
| time.left_h | {h} h {m} min left | තව පැය {h} විනාඩි {m} | இன்னும் {h} ம {m} நிமி |
| time.left_m | {m} min left | තව විනාඩි {m} | இன்னும் {m} நிமி |
| time.up | Time is up | කාලය අවසන් | நேரம் முடிந்தது |
| k2.title | Offer {id} | යෝජනාව {id} | வழங்கல் {id} |
| food.rice_qty | {n} rice and curry | බත් සහ කරි {n} | {n} சோறு கறி |
| food.bread_qty | {n} bread rolls | පාන් රෝල් {n} | {n} ரொட்டி ரோல்கள் |
| unit.portions | portions | කොටස් | பங்குகள் |
| unit.rolls | rolls | රෝල් | ரோல்கள் |
| s0.title | From surplus to a meal that arrives. | ඉතිරි ආහාරයේ සිට ලැබෙන ආහාර වේලක් දක්වා. | மீதமுள்ள உணவிலிருந்து வந்து சேரும் உணவு வரை. |
| s0.sub | In real use, each person only sees their own portal. Here you can switch between them to follow one donation from a restaurant to a family. | සැබෑ භාවිතයේදී සෑම කෙනෙක්ම දකින්නේ තමන්ගේ ද්වාරය පමණයි. මෙහිදී එක් පරිත්‍යාගයක් අවන්හලක සිට පවුලක් දක්වා යන හැටි බලන්න ඒවා අතර මාරු විය හැක. | உண்மையான பயன்பாட்டில் ஒவ்வொருவரும் தங்கள் பகுதியை மட்டுமே பார்ப்பார்கள். ஒரு நன்கொடை உணவகத்திலிருந்து குடும்பம் வரை செல்வதைப் பின்தொடர இங்கே அவற்றுக்கிடையே மாறலாம். |
| s0.soon | Coming soon | ඉක්මනින් | விரைவில் |
| s0.donor | Donor portal | පරිත්‍යාගශීලී ද්වාරය | நன்கொடையாளர் பகுதி |
| s0.donor_text | Restaurants and shops list spare food · D1–D8 (Member 01) | අවන්හල් සහ කඩ ඉතිරි ආහාර ලැයිස්තුගත කරයි · D1–D8 (සාමාජික 01) | உணவகங்களும் கடைகளும் மீதமுள்ள உணவைப் பட்டியலிடுகின்றன · D1–D8 (உறுப்பினர் 01) |
| s0.volunteer | Volunteer app | ස්වේච්ඡා සේවක යෙදුම | தன்னார்வலர் செயலி |
| s0.volunteer_text | Sachini and Ashan carry food on their bikes · V1–V8, G1 | සචිනි සහ අශාන් බයිසිකලයෙන් ආහාර ගෙන යයි · V1–V8, G1 | சச்சினியும் அஷானும் சைக்கிளில் உணவைக் கொண்டு செல்கின்றனர் · V1–V8, G1 |
| s0.kitchen | Kitchen portal | කුස්සිය ද්වාරය | சமையலக பகுதி |
| s0.kitchen_text | Hope Community Kitchen accepts, checks and shares food · K1–K5 | Hope Community Kitchen ආහාර පිළිගෙන, පරීක්ෂා කර බෙදයි · K1–K5 | Hope Community Kitchen உணவை ஏற்று, சரிபார்த்து, பகிர்கிறது · K1–K5 |
| s0.sms | Recipient · basic phone (SMS) | ලබන්නා · සාමාන්‍ය දුරකථනය (SMS) | பெறுநர் · சாதாரண தொலைபேசி (SMS) |
| s0.sms_text | Harini reserves food by text message, no app · R1 | හරිනි SMS මගින් ආහාර වෙන් කරයි, යෙදුමක් නැත · R1 | ஹரினி குறுஞ்செய்தி மூலம் உணவை முன்பதிவு செய்கிறார், செயலி இல்லை · R1 |
| s0.portal | Recipient portal · smartphone | ලබන්නාගේ ද්වාරය · ස්මාර්ට් ෆෝන් | பெறுநர் பகுதி · ஸ்மார்ட்போன் |
| s0.portal_text | No name, no login: food near you, a private pickup code · R0, R2–R5 | නමක් නැත, ලොගින් නැත: ළඟ ඇති ආහාර, පෞද්ගලික කේතයක් · R0, R2–R5 | பெயர் இல்லை, உள்நுழைவு இல்லை: அருகிலுள்ள உணவு, தனிப்பட்ட குறியீடு · R0, R2–R5 |
| s0.coord | Coordinator dashboard | සම්බන්ධීකාරක පුවරුව | ஒருங்கிணைப்பாளர் பலகை |
| s0.coord_text | The organiser checks food, approves matches and handles problems · C1–C6 | සංවිධායක ආහාර පරීක්ෂා කර, ගැළපීම් අනුමත කර ගැටලු විසඳයි · C1–C6 | ஒருங்கிணைப்பாளர் உணவைச் சரிபார்த்து, பொருத்தங்களை அங்கீகரித்து சிக்கல்களைக் கையாளுகிறார் · C1–C6 |
| s0.reset | Reset demo | ඩෙමෝව නැවත අරඹන්න | டெமோவை மீட்டமை |
| s0.fictional | All names and places are fictional. | සියලු නම් සහ ස්ථාන කල්පිතයි. | எல்லாப் பெயர்களும் இடங்களும் கற்பனையானவை. |
| s0.demo | Show demo controls (for testing and the video) | ඩෙමෝ පාලන පෙන්වන්න (පරීක්ෂණ සහ වීඩියෝව සඳහා) | டெமோ கட்டுப்பாடுகளைக் காட்டு (சோதனை மற்றும் வீடியோவுக்கு) |
| k2.measured | measured | මැන ඇත | அளக்கப்பட்டது |
| k4.here | {name} (volunteer) is here | {name} (ස්වේච්ඡා සේවක) පැමිණ ඇත | {name} (தன்னார்வலர்) வந்துவிட்டார் |
| k4.here_sub | Check the food together, then do the receipt check. | ආහාර එකට පරීක්ෂා කර, ලැබීම තහවුරු කරන්න. | உணவை ஒன்றாகச் சரிபார்த்து, பெறுதலை உறுதிப்படுத்துங்கள். |
| k4.now | Now | දැන් | இப்போது |
| demo.title | Demo controls (testing only) | ඩෙමෝ පාලන (පරීක්ෂණ සඳහා පමණි) | டெமோ கட்டுப்பாடுகள் (சோதனைக்கு மட்டும்) |
| demo.clock | clock {time} | වේලාව {time} | நேரம் {time} |
| demo.offer | Send offer to kitchen | කුස්සියට යෝජනාව යවන්න | சமையலகத்திற்கு வழங்கலை அனுப்பு |
| demo.offer_done | Offer DN-0142 sent to Hope Kitchen | DN-0142 යෝජනාව Hope Kitchen වෙත යැව්වා | DN-0142 வழங்கல் Hope Kitchen-க்கு அனுப்பப்பட்டது |
| demo.picked | Ashan picks up | අශාන් ආහාර රැගෙන යයි | அஷான் உணவை எடுக்கிறார் |
| demo.picked_done | Ashan picked up the food | අශාන් ආහාර රැගෙන ගියා | அஷான் உணவை எடுத்தார் |
| demo.code | Ashan enters code | අශාන් කේතය ඇතුළත් කරයි | அஷான் குறியீட்டை உள்ளிடுகிறார் |
| demo.code_done | Ashan entered the handover code | අශාන් භාරදීමේ කේතය ඇතුළත් කළා | அஷான் ஒப்படைப்புக் குறியீட்டை உள்ளிட்டார் |
| demo.skip | Skip 10 min | විනාඩි 10ක් ඉදිරියට | 10 நிமி முன்னே செல் |
| demo.skip_done | Clock moved 10 minutes | වේලාව විනාඩි 10ක් ඉදිරියට ගියා | நேரம் 10 நிமிடம் முன்னே சென்றது |
| demo.setups | Test set-ups (one tap, starts fresh) · for usability sessions | පරීක්ෂණ සැකසුම් (එක් තට්ටුවකින්, අලුතින් අරඹයි) · භාවිත පරීක්ෂණ සඳහා | சோதனை அமைப்புகள் (ஒரு தட்டலில், புதிதாகத் தொடங்கும்) · பயன்பாட்டுச் சோதனைக்கு |
| demo.t4a | Kitchen: new offer | කුස්සිය: නව යෝජනාවක් | சமையலகம்: புதிய வழங்கல் |
| demo.t4a_done | Ready: new offer waiting at Hope Kitchen (T4 part 1) | සූදානම්: Hope Kitchen හි නව යෝජනාවක් (T4 කොටස 1) | தயார்: Hope Kitchen-இல் புதிய வழங்கல் (T4 பகுதி 1) |
| demo.t4b | Kitchen: receipt check | කුස්සිය: ලැබීම පරීක්ෂාව | சமையலகம்: பெறுதல் சோதனை |
| demo.t4b_done | Ready: food arrived, receipt check waiting (T4 part 2) | සූදානම්: ආහාර පැමිණියා, ලැබීම පරීක්ෂා කරන්න (T4 කොටස 2) | தயார்: உணவு வந்தது, பெறுதல் சோதனை (T4 பகுதி 2) |
| demo.t5 | Recipient: food shared | ලබන්නා: ආහාර බෙදා ඇත | பெறுநர்: உணவு பகிரப்பட்டது |
| demo.t5_done | Ready: food shared by SMS (T5) | සූදානම්: ආහාර SMS මගින් බෙදා ඇත (T5) | தயார்: உணவு SMS மூலம் பகிரப்பட்டது (T5) |
| demo.offline | Offline (E6): keep changes on this device until back online | නොබැඳි (E6): නැවත සම්බන්ධ වන තුරු වෙනස්කම් මෙම උපාංගයේ තබා ගන්න | இணைப்பில்லை (E6): மீண்டும் இணையும் வரை மாற்றங்களை இந்தச் சாதனத்தில் வைத்திரு |
| story.title | Story guide | කතා මාර්ගෝපදේශය | கதை வழிகாட்டி |
| story.title_long | Story guide (for judges and testers) | කතා මාර්ගෝපදේශය (විනිසුරුවන් සහ පරීක්ෂකයින් සඳහා) | கதை வழிகாட்டி (நடுவர்கள் மற்றும் சோதனையாளர்களுக்கு) |
| story.intro | Follow one donation from a restaurant to a family. Steps tick themselves off as you use the portals. {n} of {total} done. | එක් පරිත්‍යාගයක් අවන්හලක සිට පවුලක් දක්වා යන හැටි බලන්න. ද්වාර භාවිත කරන විට පියවර ඉබේම සලකුණු වේ. {total}න් {n}ක් අවසන්. | ஒரு நன்கொடை உணவகத்திலிருந்து குடும்பம் வரை செல்வதைப் பின்தொடருங்கள். பகுதிகளைப் பயன்படுத்தும்போது படிகள் தானாகக் குறிக்கப்படும். {total}-இல் {n} முடிந்தது. |
| story.who_donor | Donor | පරිත්‍යාගශීලී | நன்கொடையாளர் |
| story.who_coordinator | Coordinator | සම්බන්ධීකාරක | ஒருங்கிணைப்பாளர் |
| story.who_volunteer | Volunteer | ස්වේච්ඡා සේවක | தன்னார்வலர் |
| story.who_kitchen | Kitchen | කුස්සිය | சமையலகம் |
| story.who_recipient | Recipient | ලබන්නා | பெறுநர் |
| story.who_impact | Impact | බලපෑම | தாக்கம் |
| story.s1 | Imesh lists 25 rice and curry + 20 bread rolls. The food check passes. | ඉමේෂ් බත් සහ කරි 25ක් + පාන් රෝල් 20ක් ලැයිස්තුගත කරයි. ආහාර පරීක්ෂාව සමත් වේ. | இமேஷ் 25 சோறு கறி + 20 ரொட்டி ரோல்களைப் பட்டியலிடுகிறார். உணவுச் சோதனை தேறுகிறது. |
| story.s2 | The coordinator checks the cooked meal; Rescue Match picks Hope Kitchen + Sachini with plain reasons. Approve it. | සම්බන්ධීකාරක පිසූ ආහාරය පරීක්ෂා කරයි; Rescue Match සරල හේතු සමඟ Hope Kitchen + සචිනි තෝරයි. එය අනුමත කරන්න. | ஒருங்கிணைப்பாளர் சமைத்த உணவைச் சரிபார்க்கிறார்; Rescue Match எளிய காரணங்களுடன் Hope Kitchen + சச்சினியைத் தேர்ந்தெடுக்கிறது. அதை அங்கீகரிக்கவும். |
| story.s3 | Sachini declines (no penalty). The backup ladder offers it to Ashan, who accepts. | සචිනි ප්‍රතික්ෂේප කරයි (දඩුවමක් නැත). උපස්ථ ලැයිස්තුව එය අශාන්ට දෙයි, ඔහු පිළිගනී. | சச்சினி மறுக்கிறார் (அபராதம் இல்லை). மாற்றுப் பட்டியல் அதை அஷானுக்கு வழங்குகிறது, அவர் ஏற்கிறார். |
| story.s3_done | Sachini declined (no penalty). The backup ladder offered it to Ashan. | සචිනි ප්‍රතික්ෂේප කළා (දඩුවමක් නැත). උපස්ථ ලැයිස්තුව එය අශාන්ට දුන්නා. | சச்சினி மறுத்தார் (அபராதம் இல்லை). மாற்றுப் பட்டியல் அதை அஷானுக்கு வழங்கியது. |
| story.s4 | Hope Kitchen accepts the offer and gets handover code 4729. | Hope Kitchen යෝජනාව පිළිගෙන භාරදීමේ කේතය 4729 ලබාගනී. | Hope Kitchen வழங்கலை ஏற்று ஒப்படைப்புக் குறியீடு 4729 பெறுகிறது. |
| story.s5 | Ashan ticks the pickup checklist, rides to the kitchen and types 4729. | අශාන් ලැයිස්තුව සලකුණු කර, කුස්සියට ගොස් 4729 ඇතුළත් කරයි. | அஷான் சரிபார்ப்புப் பட்டியலைக் குறித்து, சமையலகத்திற்குச் சென்று 4729 என உள்ளிடுகிறார். |
| story.s6 | Receipt check: 25/25 rice, 18/20 rolls (2 rejected, bag torn). | ලැබීම පරීක්ෂාව: බත් 25/25, රෝල් 18/20 (2ක් ප්‍රතික්ෂේප, බෑගය ඉරී). | பெறுதல் சோதனை: சோறு 25/25, ரோல்கள் 18/20 (2 நிராகரிப்பு, பை கிழிந்தது). |
| story.s7 | The kitchen texts families on its list. Accepted food only. | කුස්සිය තම ලැයිස්තුවේ පවුල්වලට SMS කරයි. පිළිගත් ආහාර පමණි. | சமையலகம் தன் பட்டியலில் உள்ள குடும்பங்களுக்கு SMS அனுப்புகிறது. ஏற்கப்பட்ட உணவு மட்டும். |
| story.s8 | Harini replies by SMS on a basic phone and gets pickup code 58. | හරිනි සාමාන්‍ය දුරකථනයකින් SMS මගින් පිළිතුරු දී කේතය 58 ලබාගනී. | ஹரினி சாதாரண தொலைபேசியில் SMS மூலம் பதிலளித்து குறியீடு 58 பெறுகிறார். |
| story.s9 | {name} gets +10 points; the Dehiwala mission moves; 43 items confirmed. | {name}ට ලකුණු +10; දෙහිවල මෙහෙයුම ඉදිරියට; අයිතම 43ක් තහවුරුයි. | {name}-க்கு +10 புள்ளிகள்; தெஹிவளை இலக்கு முன்னேறுகிறது; 43 பொருட்கள் உறுதி. |
| story.start | Start the story (demo: Imesh's listing arrives) | කතාව අරඹන්න (ඩෙමෝ: ඉමේෂ්ගේ ලැයිස්තුව පැමිණේ) | கதையைத் தொடங்கு (டெமோ: இமேஷின் பட்டியல் வருகிறது) |
| story.open_coordinator | Open coordinator console | සම්බන්ධීකාරක පුවරුව විවෘත කරන්න | ஒருங்கிணைப்பாளர் பலகையைத் திற |
| story.open_volunteer | Open volunteer portal | ස්වේච්ඡා සේවක ද්වාරය විවෘත කරන්න | தன்னார்வலர் பகுதியைத் திற |
| story.open_kitchen | Open kitchen portal | කුස්සිය ද්වාරය විවෘත කරන්න | சமையலக பகுதியைத் திற |
| story.open_recipient | Open recipient portal | ලබන්නාගේ ද්වාරය විවෘත කරන්න | பெறுநர் பகுதியைத் திற |
| story.open_impact | See the impact | බලපෑම බලන්න | தாக்கத்தைப் பார் |
| story.note | Step 1 (donor portal) is simulated with the Start button until Member 01's donor pages are added. | පියවර 1 (පරිත්‍යාගශීලී ද්වාරය) සාමාජික 01 ගේ පිටු එක් කරන තුරු ආරම්භ බොත්තමෙන් අනුකරණය වේ. | படி 1 (நன்கொடையாளர் பகுதி) உறுப்பினர் 01 இன் பக்கங்கள் சேர்க்கப்படும் வரை தொடக்கப் பொத்தானால் உருவகப்படுத்தப்படுகிறது. |
| r3.choose | Choose what you need | ඔබට අවශ්‍ය දේ තෝරන්න | உங்களுக்குத் தேவையானதைத் தேர்ந்தெடுங்கள் |
| r3.limit | Up to {n} of each food per family. One code for everything. | එක් පවුලකට එක් ආහාරයකින් {n}ක් දක්වා. සියල්ලටම එක කේතයක්. | ஒரு குடும்பத்திற்கு ஒவ்வொரு உணவிலும் {n} வரை. எல்லாவற்றுக்கும் ஒரே குறியீடு. |
| r3.pick_one | Choose at least 1 packet | අවම වශයෙන් පැකට් 1ක් තෝරන්න | குறைந்தது 1 பொதியைத் தேர்ந்தெடுங்கள் |
| kt.title | Tonight at Hope Kitchen | අද රෑ Hope Kitchen හි | இன்றிரவு Hope Kitchen-இல் |
| kt.extras | {n} extras | අමතර {n} | கூடுதல் {n} |
| kt.go_handover | Continue: volunteer arrival and handover | ඉදිරියට: ස්වේච්ඡා සේවකයා පැමිණීම සහ භාරදීම | தொடர்க: தன்னார்வலர் வருகை மற்றும் ஒப்படைப்பு |
| kt.go_share | Continue: share the food you accepted | ඉදිරියට: පිළිගත් ආහාර බෙදන්න | தொடர்க: ஏற்ற உணவைப் பகிருங்கள் |
| kt.next_help | Your next step tonight | අද රෑ ඔබේ ඊළඟ පියවර | இன்றிரவு உங்கள் அடுத்த படி |
| kt.nothing | Nothing yet tonight. New offers appear on Home. | අද රෑ තවම කිසිවක් නැත. නව යෝජනා මුල් පිටුවේ පෙන්වයි. | இன்றிரவு இதுவரை எதுவும் இல்லை. புதிய வழங்கல்கள் முகப்பில் தோன்றும். |
| k1.see_pickups | See pickups · {c} of {r} packets collected | ලබාගැනීම් බලන්න · පැකට් {r}න් {c}ක් ලබාගෙන ඇත | பெறுதல்களைப் பார் · {r}-இல் {c} பொதிகள் பெறப்பட்டன |
| k5.r_other | Other (type the reason) | වෙනත් (හේතුව ලියන්න) | பிற (காரணத்தைத் தட்டச்சு செய்யுங்கள்) |
| k5.other_label | Reason in your own words | ඔබේම වචනවලින් හේතුව | உங்கள் சொந்த வார்த்தைகளில் காரணம் |
| k42.join_how | Families join by texting JOIN to the kitchen's number, or staff add them at the counter. Only the phone number and language are kept, never names. | පවුල් JOIN ලෙස කුස්සියේ අංකයට SMS කර හෝ කවුන්ටරයේදී කාර්ය මණ්ඩලය හරහා එක් වේ. තබා ගන්නේ දුරකථන අංකය සහ භාෂාව පමණි, නම් නොවේ. | குடும்பங்கள் சமையலக எண்ணுக்கு JOIN என SMS அனுப்பி அல்லது கவுண்டரில் ஊழியர்கள் மூலம் சேரலாம். தொலைபேசி எண்ணும் மொழியும் மட்டுமே வைக்கப்படும், பெயர்கள் அல்ல. |
| k42.collected_sms_toast | Code {code} marked as collected. A thank-you SMS was sent to their phone. | කේතය {code} ලබාගත් ලෙස සලකුණු කළා. ඔවුන්ගේ දුරකථනයට ස්තුති SMS එකක් යැව්වා. | குறியீடு {code} பெறப்பட்டதாகக் குறிக்கப்பட்டது. அவர்கள் தொலைபேசிக்கு நன்றி SMS அனுப்பப்பட்டது. |
| sms.collected | DONNERS: Thank you for collecting your food from {kitchen}. Enjoy your meal. | DONNERS: {kitchen} වෙතින් ආහාර ලබාගත්තාට ස්තුතියි. රසවත් ආහාර වේලක්! | DONNERS: {kitchen}-இலிருந்து உணவைப் பெற்றதற்கு நன்றி. நல்ல உணவு! |
| sms.too_many | DONNERS: Each family can reserve up to {max} packets. Reply a number from 1 to {max}. | DONNERS: එක් පවුලකට පැකට් {max}ක් දක්වා වෙන් කළ හැක. 1 සිට {max} දක්වා අංකයක් යවන්න. | DONNERS: ஒரு குடும்பம் {max} பொதிகள் வரை முன்பதிவு செய்யலாம். 1 முதல் {max} வரை ஒரு எண்ணை அனுப்புங்கள். |
| r2.needs_hint | Avoid some foods (for example gluten or nuts)? Tell us once and we'll mark them. Saved only on this phone. | සමහර ආහාර (උදා. ග්ලූටන්, ඇට වර්ග) නොකන්නේද? එක් වරක් කියන්න, අපි ඒවා සලකුණු කරන්නෙමු. මෙම දුරකථනයේ පමණක් සුරැකේ. | சில உணவுகளைத் தவிர்க்கிறீர்களா (உதா. குளூட்டன், கொட்டைகள்)? ஒருமுறை சொல்லுங்கள், நாங்கள் குறிப்போம். இந்தத் தொலைபேசியில் மட்டும் சேமிக்கப்படும். |
| k4.carrying | Bringing your food from {donor}. | {donor} වෙතින් ඔබේ ආහාර ගෙන එයි. | {donor}-இலிருந்து உங்கள் உணவைக் கொண்டு வருகிறார். |
| k5.saved_offline | Receipt saved on this phone. It will be sent when you are back online, and then {name} (volunteer) gets +10 points. | ලැබීම මෙම දුරකථනයේ සුරැකුණා. නැවත සම්බන්ධ වූ විට එය යවනු ලැබේ, එවිට {name}ට (ස්වේච්ඡා සේවක) ලකුණු +10ක්. | பெறுதல் இந்தத் தொலைபேசியில் சேமிக்கப்பட்டது. மீண்டும் இணைந்ததும் அனுப்பப்படும், அப்போது {name}-க்கு (தன்னார்வலர்) +10 புள்ளிகள். |
| k42.queued_toast | You are offline. The SMS to the {n} families on your list will be sent as soon as you are back online. | ඔබ නොබැඳි. නැවත සම්බන්ධ වූ වහාම ඔබේ ලැයිස්තුවේ පවුල් {n}ට SMS යවනු ලැබේ. | நீங்கள் இணைப்பில் இல்லை. மீண்டும் இணைந்ததும் உங்கள் பட்டியலில் உள்ள {n} குடும்பங்களுக்கு SMS அனுப்பப்படும். |

## Donor D1–D8, start screen and story step 1 (Member 01, 12 Dec)

Sinhala and Tamil are drafts, to be checked by a fluent speaker with the rest of this file. Includes Member 02's donor listing strings (project doc section 3). Rows here replace earlier rows with the same key.

| Key | English | සිංහල (draft) | தமிழ் (draft) |
|---|---|---|---|
| d.step | List food {n}/4 | ආහාර ලැයිස්තුව {n}/4 | உணவுப் பட்டியல் {n}/4 |
| d.repeat | Repeat last donation | පෙර පරිත්‍යාගය නැවත කරන්න | கடைசி நன்கொடையை மீண்டும் செய் |
| d2.title | What food do you have? | ඔබ ළඟ ඇති ආහාර මොනවාද? | உங்களிடம் என்ன உணவு உள்ளது? |
| d2.name | Food name | ආහාරයේ නම | உணவின் பெயர் |
| d2.category | Category | වර්ගය | வகை |
| d2.cat_cooked | Cooked meal | පිසූ ආහාර වේල | சமைத்த உணவு |
| d2.cat_bakery | Same-day bakery | අද දින බේකරි නිෂ්පාදන | அன்றைய பேக்கரி பொருள் |
| d2.cat_packaged | Sealed packaged food | මුද්‍රා තැබූ ඇසුරුම් ආහාර | சீல் செய்த பொதி உணவு |
| d2.cat_dry | Dry rations | වියළි ආහාර ද්‍රව්‍ය | உலர் உணவுப் பொருட்கள் |
| d2.cat_fruit | Whole fruit and vegetables | පලතුරු සහ එළවළු | முழு பழங்கள், காய்கறிகள் |
| d2.qty | Quantity | ප්‍රමාණය | அளவு |
| d2.unit | Unit | ඒකකය | அலகு |
| d2.packaging | Packaging | ඇසුරුම | பொதியிடல் |
| d2.add | Add another item | තවත් අයිතමයක් එක් කරන්න | இன்னொரு பொருளைச் சேர் |
| d3.title | Food safety | ආහාර සුරක්ෂිතතාව | உணவுப் பாதுகாப்பு |
| d3.prepared | Prepared at | සකස් කළ වේලාව | தயாரித்த நேரம் |
| d3.holding | How is it kept? | එය තබා ඇත්තේ කෙසේද? | எப்படி வைக்கப்பட்டுள்ளது? |
| d3.hot | Hot | උණුසුම්ව | சூடாக |
| d3.chilled | Chilled | ශීතලව | குளிரூட்டி |
| d3.room | Room temperature | කාමර උෂ්ණත්වයේ | அறை வெப்பநிலையில் |
| d3.temp | Temperature (°C) | උෂ්ණත්වය (°C) | வெப்பநிலை (°C) |
| d3.measured | I measured it | මම එය මැන්නා | நான் அளந்தேன் |
| d3.since | Kept this way since | මේ විදිහට තබා ඇත්තේ | இவ்வாறு வைக்கப்பட்ட நேரம் |
| d3.allergens | Allergens (as declared) | ආසාත්මිකතා (ප්‍රකාශ කළ පරිදි) | ஒவ்வாமைப் பொருட்கள் (அறிவித்தபடி) |
| d4.title | Collection | එකතු කිරීම | சேகரிப்பு |
| d4.address | Pickup address | ලබාගන්නා ලිපිනය | எடுக்கும் முகவரி |
| d4.window | Pickup window | ලබාගත හැකි කාලය | எடுக்கும் நேரம் |
| d4.from | From | සිට | முதல் |
| d4.to | To | දක්වා | வரை |
| d4.contact | Contact person | සම්බන්ධ විය යුතු පුද්ගලයා | தொடர்பு நபர் |
| d4.method | Contact by | සම්බන්ධ කරගන්නා ආකාරය | தொடர்பு முறை |
| d5.title | Check and submit | පරීක්ෂා කර යොමු කරන්න | சரிபார்த்து சமர்ப்பி |
| d5.declare | I confirm this food was not served to customers and the details are true. | මෙම ආහාර පාරිභෝගිකයන්ට පිළිගැන්වූ ඒවා නොවන බවත් විස්තර සත්‍ය බවත් මම තහවුරු කරමි. | இந்த உணவு வாடிக்கையாளர்களுக்குப் பரிமாறப்படவில்லை, விவரங்கள் உண்மை என உறுதிப்படுத்துகிறேன். |
| d5.submit | Submit for food check | ආහාර පරීක්ෂාවට යොමු කරන්න | உணவுச் சோதனைக்கு சமர்ப்பி |
| d.role | Donor | පරිත්‍යාගශීලී | நன்கொடையாளர் |
| d.nav_home | Home | මුල් පිටුව | முகப்பு |
| d.nav_list | List food | ආහාර දාන්න | உணவைப் பட்டியலிடு |
| d.nav_impact | Impact | බලපෑම | தாக்கம் |
| d.nav_community | Community | ප්‍රජාව | சமூகம் |
| d.step_eyebrow | List food · step {n} of 4 | ආහාර දැමීම · පියවර {n}/4 | உணவுப் பட்டியல் · படி {n}/4 |
| d.st_submitted | Waiting for the coordinator's check | සම්බන්ධීකාරක පරීක්ෂාව බලාපොරොත්තුවෙන් | ஒருங்கிணைப்பாளர் சரிபார்ப்புக்காகக் காத்திருக்கிறது |
| d.st_eligible | Passed the food check | ආහාර පරීක්ෂාව සමත් | உணவுச் சோதனையில் தேர்ச்சி |
| d.st_matched | Matched with a kitchen | කුස්සියකට ගැළපුණා | சமையலகத்துடன் பொருந்தியது |
| d.st_offered | Finding a volunteer | ස්වේච්ඡා සේවකයෙකු සොයමින් | தன்னார்வலரைத் தேடுகிறது |
| d.st_accepted | Volunteer on the way | ස්වේච්ඡා සේවකයා එමින් සිටී | தன்னார்வலர் வருகிறார் |
| d.st_picked_up | Picked up, on the way to the kitchen | ලබාගත්තා, කුස්සියට යමින් | எடுக்கப்பட்டது, சமையலகத்துக்குச் செல்கிறது |
| d.st_delivered | Delivered and checked | ලැබී පරීක්ෂා කළා | சேர்ந்து சரிபார்க்கப்பட்டது |
| d.st_info_needed | Information needed | තොරතුරු අවශ්‍යයි | தகவல் தேவை |
| d.st_blocked | Can't be shared | බෙදිය නොහැක | பகிர முடியாது |
| d.st_cancelled_safe | Pickup cancelled safely | ලබාගැනීම ආරක්ෂිතව අවලංගු කළා | எடுத்தல் பாதுகாப்பாக ரத்து செய்யப்பட்டது |
| d1.sub | {area} · {level} partner | {area} · {level} හවුල්කරු | {area} · {level} கூட்டாளர் |
| d1.active | Your donation now | ඔබේ දැන් පරිත්‍යාගය | உங்கள் தற்போதைய நன்கொடை |
| d1.track | Track this donation | මෙම පරිත්‍යාගය බලන්න | இந்த நன்கொடையைப் பின்தொடர் |
| d1.list | List food | ආහාර දාන්න | உணவைப் பட்டியலிடு |
| d1.continue | Continue your listing | ඔබේ ලැයිස්තුව දිගටම කරන්න | உங்கள் பட்டியலைத் தொடருங்கள் |
| d1.repeat_sub | {items} · fills everything in one tap | {items} · එක තට්ටුවකින් සියල්ල පිරේ | {items} · ஒரே தட்டலில் எல்லாம் நிரம்பும் |
| d1.month | This month | මේ මාසය | இந்த மாதம் |
| d1.confirmed | items confirmed delivered | අයිතම ලැබුණු බව තහවුරුයි | பொருட்கள் சேர்ந்ததாக உறுதி |
| d1.impact_note | {r} turned away · counted only after the kitchen checks | {r}ක් ප්‍රතික්ෂේප · කුස්සිය පරීක්ෂා කළ පසු පමණක් ගණන් ගනී | {r} நிராகரிப்பு · சமையலகம் சரிபார்த்த பின்பே கணக்கிடப்படும் |
| d1.none | No food listed tonight. When you close, list spare food in about 2 minutes. | අද රෑ ආහාර දමා නැත. වසන විට, විනාඩි 2කින් පමණ ඉතිරි ආහාර දාන්න. | இன்றிரவு உணவு பட்டியலிடப்படவில்லை. மூடும்போது சுமார் 2 நிமிடத்தில் மீதமுள்ள உணவைப் பட்டியலிடுங்கள். |
| d1.new_night | Demo: a new listing starts a new evening and replaces {id}. | ඩෙමෝ: නව ලැයිස්තුවක් නව සවසක් අරඹා {id} වෙනුවට යයි. | டெமோ: புதிய பட்டியல் புதிய மாலையைத் தொடங்கி {id}-ஐ மாற்றும். |
| d2.sub_repeat | Filled in from your last donation. Change anything. | ඔබේ පෙර පරිත්‍යාගයෙන් පුරවා ඇත. ඕනෑම දෙයක් වෙනස් කරන්න. | உங்கள் கடைசி நன்கொடையிலிருந்து நிரப்பப்பட்டது. எதையும் மாற்றலாம். |
| d2.sub_new | Add each food you want to give. | දීමට කැමති සෑම ආහාරයක්ම එක් කරන්න. | கொடுக்க விரும்பும் ஒவ்வொரு உணவையும் சேர்க்கவும். |
| d2.item | Item {n} | අයිතමය {n} | பொருள் {n} |
| d2.remove | Remove item {n} | අයිතමය {n} ඉවත් කරන්න | பொருள் {n}-ஐ நீக்கு |
| d2.edit | Edit {name} | {name} වෙනස් කරන්න | {name}-ஐத் திருத்து |
| d2.name_ph | For example: rice and curry | උදා: බත් සහ කරි | எ.கா: சோறு கறி |
| d2.pick | Choose | තෝරන්න | தேர்ந்தெடு |
| d2.pk_boxes | Sealed food boxes | වසා ඇති ආහාර පෙට්ටි | மூடிய உணவுப் பெட்டிகள் |
| d2.pk_paper | Paper bags | කඩදාසි බෑග් | காகிதப் பைகள் |
| d2.pk_tubs | Tubs with lids | පියන සහිත බඳුන් | மூடியுள்ள டப்பாக்கள் |
| d2.pk_sealed | Original sealed pack | මුල් මුද්‍රා තැබූ ඇසුරුම | அசல் சீல் பொதி |
| d2.pk_damaged | Damaged packaging | හානි වූ ඇසුරුම | சேதமடைந்த பொதி |
| unit.pieces | pieces | කෑලි | துண்டுகள் |
| unit.packs | packs | පැකට් | பொதிகள் |
| unit.kg | kg | කි.ග්‍රෑ. | கி.கி. |
| d2.next | Next: food safety | ඊළඟ: ආහාර සුරක්ෂිතතාව | அடுத்து: உணவுப் பாதுகாப்பு |
| d2.need_name | Add a name and a category for each item. | සෑම අයිතමයකටම නමක් සහ වර්ගයක් එක් කරන්න. | ஒவ்வொரு பொருளுக்கும் பெயரும் வகையும் சேர்க்கவும். |
| d3.sub | We check each item as you type. | ඔබ ටයිප් කරන විටම සෑම අයිතමයක්ම පරීක්ෂා කරමු. | நீங்கள் தட்டச்சு செய்யும்போதே ஒவ்வொரு பொருளையும் சரிபார்க்கிறோம். |
| d3.other | Other | වෙනත් | வேறு |
| d3.now | Now | දැන් | இப்போது |
| d3.repeat_note | Times and temperature are today's, so enter them fresh. | වේලාවන් සහ උෂ්ණත්වය අදට අදාළයි, එබැවින් අලුතින් දාන්න. | நேரமும் வெப்பநிலையும் இன்றையவை, எனவே புதிதாக உள்ளிடுங்கள். |
| d3.next | Next: collection | ඊළඟ: එකතු කිරීම | அடுத்து: சேகரிப்பு |
| d3.ai_note | Food safety uses fixed rules, never AI. | ආහාර සුරක්ෂිතතාවට ස්ථිර නීති පමණයි, AI නොවේ. | உணவுப் பாதுகாப்புக்கு நிலையான விதிகள் மட்டும், AI இல்லை. |
| d3.sl_time | Times are Sri Lanka time · now {time} | වේලාවන් ශ්‍රී ලංකා වේලාවෙන් · දැන් {time} | நேரங்கள் இலங்கை நேரம் · இப்போது {time} |
| d3.rules_title | When can cooked food be shared? | පිසූ ආහාර බෙදිය හැක්කේ කවදාද? | சமைத்த உணவை எப்போது பகிரலாம்? |
| d3.rule_cooked | It is kept hot (60 °C or more) or chilled (5 °C or less), and you measured it with a thermometer. | එය උණුසුම්ව (60 °C හෝ වැඩි) හෝ ශීතලව (5 °C හෝ අඩු) තබා ඇති අතර, ඔබ උෂ්ණත්වමානයකින් එය මැන ඇත. | அது சூடாக (60 °C அல்லது அதிகம்) அல்லது குளிரூட்டி (5 °C அல்லது குறைவு) வைக்கப்பட்டு, வெப்பமானியால் அளக்கப்பட்டுள்ளது. |
| d3.rule_2h | It is safe for 2 hours from "Kept this way since". After those 2 hours it can't be shared. | "මේ විදිහට තබා ඇත්තේ" වේලාවේ සිට පැය 2ක් ආරක්ෂිතයි. පැය 2 ගත වූ පසු එය බෙදිය නොහැක. | "இவ்வாறு வைக்கப்பட்ட நேரம்" முதல் 2 மணி நேரம் பாதுகாப்பானது. 2 மணி நேரத்திற்குப் பிறகு பகிர முடியாது. |
| d3.rule_room | Cooked food left at room temperature can't be shared. | කාමර උෂ්ණත්වයේ තැබූ පිසූ ආහාර බෙදිය නොහැක. | அறை வெப்பநிலையில் வைத்த சமைத்த உணவைப் பகிர முடியாது. |
| d3.rule_other | Same-day bakery food, sealed packaged food, dry rations and whole fruit can be shared today. | අද දින බේකරි ආහාර, මුද්‍රා තැබූ ඇසුරුම් ආහාර, වියළි ආහාර සහ පලතුරු අද බෙදිය හැක. | அன்றைய பேக்கரி உணவு, சீல் செய்த பொதி உணவு, உலர் உணவு, முழு பழங்களை இன்று பகிரலாம். |
| d3.left | Safe until {time} (2 hours after {since}) · {left} | {time} දක්වා ආරක්ෂිතයි ({since} සිට පැය 2) · {left} | {time} வரை பாதுகாப்பானது ({since} முதல் 2 மணி நேரம்) · {left} |
| coach.ok | Looks safe to share | බෙදීමට ආරක්ෂිත බව පෙනේ | பகிர பாதுகாப்பானதாகத் தெரிகிறது |
| coach.wait | Looks safe. A coordinator also checks it. | ආරක්ෂිත බව පෙනේ. සම්බන්ධීකාරකයෙකුද එය පරීක්ෂා කරයි. | பாதுகாப்பானதாகத் தெரிகிறது. ஒருங்கிணைப்பாளரும் சரிபார்ப்பார். |
| coach.missing | Still needed | තවම අවශ්‍යයි | இன்னும் தேவை |
| coach.blocked | This food can't be shared | මෙම ආහාර බෙදිය නොහැක | இந்த உணவைப் பகிர முடியாது |
| rule.cooked | Kept hot (60 °C or more) or chilled (5 °C or less) and measured. Safe by {time}: 2 hours after it started being kept this way. | උණුසුම්ව (60 °C හෝ වැඩි) හෝ ශීතලව (5 °C හෝ අඩු) තබා, මැන ඇත. {time} දක්වා ආරක්ෂිතයි: එසේ තැබීම පටන් ගත් වේලාවේ සිට පැය 2. | சூடாக (60 °C அல்லது அதிகம்) அல்லது குளிர்ச்சியாக (5 °C அல்லது குறைவு) வைத்து அளக்கப்பட்டது. {time} வரை பாதுகாப்பானது: இப்படி வைக்கத் தொடங்கியதிலிருந்து 2 மணி நேரம். |
| rule.bakery | Same-day bakery food can be shared today. | අද දින බේකරි ආහාර අද බෙදිය හැක. | அன்றைய பேக்கரி உணவை இன்று பகிரலாம். |
| rule.packaged | Sealed packaged food can be shared within its date. | මුද්‍රා තැබූ ඇසුරුම් ආහාර දිනය තුළ බෙදිය හැක. | சீல் செய்த பொதி உணவை அதன் தேதிக்குள் பகிரலாம். |
| rule.dry | Dry rations can be shared. | වියළි ආහාර ද්‍රව්‍ය බෙදිය හැක. | உலர் உணவுப் பொருட்களைப் பகிரலாம். |
| rule.fruit | Whole fruit and vegetables can be shared. | පලතුරු සහ එළවළු බෙදිය හැක. | முழு பழங்கள், காய்கறிகளைப் பகிரலாம். |
| rule.big_qty | This is much more than you usually give, so a coordinator checks it. | මෙය ඔබ සාමාන්‍යයෙන් දෙන ප්‍රමාණයට වඩා බොහෝ වැඩියි, එබැවින් සම්බන්ධීකාරකයෙකු පරීක්ෂා කරයි. | இது நீங்கள் வழக்கமாகக் கொடுப்பதை விட மிக அதிகம், எனவே ஒருங்கிணைப்பாளர் சரிபார்ப்பார். |
| rule.cooked_room_long | Cooked food kept at room temperature for more than 2 hours (here: {h} h) is not safe for others. | පැය 2කට වඩා (මෙහි: පැය {h}) කාමර උෂ්ණත්වයේ තැබූ පිසූ ආහාර අන් අයට ආරක්ෂිත නැත. | 2 மணி நேரத்துக்கு மேல் (இங்கே: {h} மணி) அறை வெப்பநிலையில் வைத்த சமைத்த உணவு மற்றவர்களுக்குப் பாதுகாப்பானது அல்ல. |
| rule.cooked_room | Cooked food must be kept hot (60 °C or more) or chilled (5 °C or less) to be shared. | පිසූ ආහාර බෙදීමට නම් උණුසුම්ව (60 °C හෝ වැඩි) හෝ ශීතලව (5 °C හෝ අඩු) තැබිය යුතුයි. | சமைத்த உணவைப் பகிர, சூடாக (60 °C அல்லது அதிகம்) அல்லது குளிர்ச்சியாக (5 °C அல்லது குறைவு) வைக்க வேண்டும். |
| rule.not_hot | {t} °C is not hot enough. Hot food must be 60 °C or more. | {t} °C ප්‍රමාණවත් ලෙස උණුසුම් නැත. උණුසුම් ආහාර 60 °C හෝ වැඩි විය යුතුයි. | {t} °C போதுமான சூடு இல்லை. சூடான உணவு 60 °C அல்லது அதிகமாக இருக்க வேண்டும். |
| rule.not_cold | {t} °C is not cold enough. Chilled food must be 5 °C or less. | {t} °C ප්‍රමාණවත් ලෙස ශීතල නැත. ශීතල ආහාර 5 °C හෝ අඩු විය යුතුයි. | {t} °C போதுமான குளிர் இல்லை. குளிர்ந்த உணவு 5 °C அல்லது குறைவாக இருக்க வேண்டும். |
| rule.too_late | It has been kept for more than 2 hours, so its safe time has passed. | පැය 2කට වඩා තබා ඇති නිසා එහි ආරක්ෂිත කාලය ඉක්මවා ඇත. | 2 மணி நேரத்துக்கு மேல் வைக்கப்பட்டதால் பாதுகாப்பான நேரம் கடந்துவிட்டது. |
| rule.damaged | Food in damaged packaging can't be shared. | හානි වූ ඇසුරුමක ඇති ආහාර බෙදිය නොහැක. | சேதமடைந்த பொதியிலுள்ள உணவைப் பகிர முடியாது. |
| rule.home | Home-cooked food is not part of the pilot. | ගෙදර පිසූ ආහාර නියමු ව්‍යාපෘතියට අයත් නැත. | வீட்டில் சமைத்த உணவு முன்னோட்டத் திட்டத்தில் இல்லை. |
| rule.missing | Please add: {list} | කරුණාකර එක් කරන්න: {list} | தயவுசெய்து சேர்க்கவும்: {list} |
| rule.measure | Please measure the temperature with a thermometer and tick "I measured it". | කරුණාකර උෂ්ණත්වමානයකින් උෂ්ණත්වය මැන "මම එය මැන්නා" සලකුණු කරන්න. | வெப்பமானியால் வெப்பநிலையை அளந்து "நான் அளந்தேன்" என்பதைக் குறியிடுங்கள். |
| rule.future | The time for {list} is later than now ({now}). Please check it. | {list} සඳහා වේලාව දැන් ({now}) ට වඩා පසුවයි. කරුණාකර පරීක්ෂා කරන්න. | {list} நேரம் இப்போதைய நேரத்தை ({now}) விட பிந்தியது. தயவுசெய்து சரிபார்க்கவும். |
| rule.instead_title | What you can do instead | ඒ වෙනුවට ඔබට කළ හැකි දේ | அதற்குப் பதிலாக நீங்கள் செய்யக்கூடியவை |
| rule.instead1 | Use it for staff meals or compost today. | අද එය සේවක ආහාරයට හෝ කොම්පෝස්ට් සඳහා යොදන්න. | இன்று அதை ஊழியர் உணவுக்கு அல்லது உரத்துக்குப் பயன்படுத்துங்கள். |
| rule.instead2 | Next time, keep cooked food hot (60 °C or more) or chilled (5 °C or less) and list it early. | ඊළඟ වතාවේ, පිසූ ආහාර උණුසුම්ව (60 °C හෝ වැඩි) හෝ ශීතලව (5 °C හෝ අඩු) තබා ඉක්මනින් දාන්න. | அடுத்த முறை, சமைத்த உணவைச் சூடாக (60 °C அல்லது அதிகம்) அல்லது குளிர்ச்சியாக (5 °C அல்லது குறைவு) வைத்து விரைவில் பட்டியலிடுங்கள். |
| rule.instead_pack | Next time, use clean, closed packaging. | ඊළඟ වතාවේ පිරිසිදු, වසා ඇති ඇසුරුම් භාවිත කරන්න. | அடுத்த முறை சுத்தமான, மூடிய பொதியைப் பயன்படுத்துங்கள். |
| f.name | food name | ආහාරයේ නම | உணவின் பெயர் |
| f.category | category | වර්ගය | வகை |
| f.qty | quantity | ප්‍රමාණය | அளவு |
| f.unit | unit | ඒකකය | அலகு |
| f.packaging | packaging | ඇසුරුම | பொதியிடல் |
| f.holding | how it is kept | තබා ඇති ආකාරය | வைக்கப்பட்டுள்ள முறை |
| f.preparedat | when it was made | සෑදූ වේලාව | தயாரித்த நேரம் |
| f.holdingsince | since when it is kept this way | මේ විදිහට තැබූ වේලාව | இப்படி வைத்த நேரம் |
| f.tempc | temperature | උෂ්ණත්වය | வெப்பநிலை |
| f.tempmeasured | measured temperature | මැනූ උෂ්ණත්වය | அளந்த வெப்பநிலை |
| d4.sub | Your saved details are filled in. | ඔබ සුරැකි විස්තර පුරවා ඇත. | நீங்கள் சேமித்த விவரங்கள் நிரப்பப்பட்டுள்ளன. |
| d4.change | Change | වෙනස් කරන්න | மாற்று |
| d4.lock | Volunteers only see "{area}" until they accept. Then they see the exact address. | ස්වේච්ඡා සේවකයින් පිළිගන්නා තුරු දකින්නේ "{area}" පමණයි. ඉන්පසු නිවැරදි ලිපිනය දකියි. | தன்னார்வலர்கள் ஏற்கும் வரை "{area}" மட்டுமே பார்ப்பார்கள். பின்னர் சரியான முகவரியைப் பார்ப்பார்கள். |
| d4.ready | Ready for pickup | ලබාගැනීමට සූදානම් | எடுக்கத் தயார் |
| d4.ready_now | Ready now | දැන් සූදානම් | இப்போது தயார் |
| d4.in30 | In 30 min | විනාඩි 30කින් | 30 நிமிடத்தில் |
| d4.in60 | In 1 hour | පැය 1කින් | 1 மணி நேரத்தில் |
| d4.m_call | Call | ඇමතුම | அழைப்பு |
| d4.m_sms | SMS | SMS | SMS |
| d4.m_whatsapp | WhatsApp | WhatsApp | WhatsApp |
| d4.next | Next: check and submit | ඊළඟ: පරීක්ෂා කර යොමු කරන්න | அடுத்து: சரிபார்த்து சமர்ப்பி |
| d4.window_err | The "to" time must be after the "from" time. | "දක්වා" වේලාව "සිට" වේලාවට පසු විය යුතුයි. | "வரை" நேரம் "முதல்" நேரத்துக்குப் பிறகு இருக்க வேண்டும். |
| d4.need | Please fill in the address, pickup window and contact person. | කරුණාකර ලිපිනය, ලබාගත හැකි කාලය සහ සම්බන්ධ පුද්ගලයා පුරවන්න. | முகவரி, எடுக்கும் நேரம், தொடர்பு நபரை நிரப்புங்கள். |
| d5.sub | Takes about 2 minutes in total. | සම්පූර්ණයෙන් විනාඩි 2ක් පමණ ගතවේ. | மொத்தம் சுமார் 2 நிமிடம் ஆகும். |
| d5.food | Food | ආහාර | உணவு |
| d5.pickup | Pickup | ලබාගැනීම | எடுத்தல் |
| d5.edit | Edit | වෙනස් කරන්න | திருத்து |
| d5.safe | Safe | ආරක්ෂිතයි | பாதுகாப்பு |
| d5.fix | Needs a fix | නිවැරදි කිරීම අවශ්‍යයි | திருத்தம் தேவை |
| d5.no | Can't share | බෙදිය නොහැක | பகிர முடியாது |
| d5.kept_hot | Hot · {t} °C | උණුසුම් · {t} °C | சூடு · {t} °C |
| d5.kept_chilled | Chilled · {t} °C | ශීතල · {t} °C | குளிர் · {t} °C |
| d5.kept_room | Room temperature | කාමර උෂ්ණත්වය | அறை வெப்பநிலை |
| d5.kept_other | Other | වෙනත් | வேறு |
| d5.contains | contains {list} | {list} අඩංගුයි | {list} உள்ளது |
| d5.window | Ready {range} · {contact}, by {method} | සූදානම් {range} · {contact}, {method} මගින් | தயார் {range} · {contact}, {method} மூலம் |
| d5.safeby_note | Cooked meal: 2 hours after it started being kept hot or chilled | පිසූ ආහාර: උණුසුම්ව හෝ ශීතලව තැබීම පටන් ගත් වේලාවේ සිට පැය 2 | சமைத்த உணவு: சூடாக அல்லது குளிர்ச்சியாக வைக்கத் தொடங்கியதிலிருந்து 2 மணி நேரம் |
| d5.demo_clock | After you send it, the rest of the demo story runs on a demo evening clock, so the next screens show evening times. | ඔබ එය යැවූ පසු, ඩෙමෝ කතාවේ ඉතිරි කොටස සවස ඩෙමෝ ඔරලෝසුවක ක්‍රියා කරයි, එබැවින් ඊළඟ තිර සවස වේලාවන් පෙන්වයි. | நீங்கள் அனுப்பிய பிறகு, டெமோ கதையின் மீதி ஒரு மாலை டெமோ கடிகாரத்தில் ஓடும், எனவே அடுத்த திரைகள் மாலை நேரங்களைக் காட்டும். |
| d5.human | Cooked meals are also checked by a coordinator. This usually takes a few minutes. | පිසූ ආහාර සම්බන්ධීකාරකයෙකු විසින්ද පරීක්ෂා කරයි. සාමාන්‍යයෙන් විනාඩි කිහිපයක් ගතවේ. | சமைத்த உணவை ஒருங்கிணைப்பாளரும் சரிபார்ப்பார். பொதுவாக சில நிமிடங்கள் ஆகும். |
| d5.declare_err | Please tick the box to confirm. | කරුණාකර තහවුරු කිරීමට කොටුව සලකුණු කරන්න. | உறுதிப்படுத்த பெட்டியைக் குறியிடுங்கள். |
| d5.sent_wait | Submitted. A coordinator is checking your cooked food. | යොමු කළා. සම්බන්ධීකාරකයෙකු ඔබේ පිසූ ආහාර පරීක්ෂා කරයි. | சமர்ப்பிக்கப்பட்டது. ஒருங்கிணைப்பாளர் உங்கள் சமைத்த உணவைச் சரிபார்க்கிறார். |
| d5.sent_ok | Submitted. Your food passed the check. | යොමු කළා. ඔබේ ආහාර පරීක්ෂාව සමත් විය. | சமர்ப்பிக்கப்பட்டது. உங்கள் உணவு சோதனையில் தேறியது. |
| d6.eyebrow | {id} · live · updates by itself | {id} · සජීවී · ඉබේම යාවත්කාලීන වේ | {id} · நேரலை · தானாகப் புதுப்பிக்கும் |
| d6.left | left | ඉතිරියි | மீதம் |
| d6.who | Who is coming | එන්නේ කවුද | யார் வருகிறார் |
| d6.vol | {name} (volunteer) | {name} (ස්වේච්ඡා සේවක) | {name} (தன்னார்வலர்) |
| d6.crew | {crew} · {vehicle} | {crew} · {vehicle} | {crew} · {vehicle} |
| d6.bike | bike with insulated bag | පරිවරණ බෑගය සහිත බයිසිකලය | வெப்பப் பையுடன் சைக்கிள் |
| d6.car | car | කාරය | கார் |
| d6.arrives | Arrives about {time} | {time} පමණ පැමිණේ | சுமார் {time}-க்கு வருவார் |
| d6.privacy | We share only first names. {name} can see your exact address now. | අපි බෙදාගන්නේ මුල් නම් පමණයි. {name}ට දැන් ඔබේ නිවැරදි ලිපිනය පෙනේ. | முதல் பெயர்களை மட்டுமே பகிர்கிறோம். {name} இப்போது உங்கள் சரியான முகவரியைப் பார்க்கலாம். |
| d6.keep_hot | Please keep the food hot until it is collected. | ආහාර ලබාගන්නා තුරු උණුසුම්ව තබන්න. | உணவு எடுக்கப்படும் வரை சூடாக வையுங்கள். |
| d6.cancelled | Please don't hold this food. The coordinator cancelled the pickup safely. Thank you for trying. | කරුණාකර මෙම ආහාර තබා නොගන්න. සම්බන්ධීකාරක ලබාගැනීම ආරක්ෂිතව අවලංගු කළා. උත්සාහයට ස්තූතියි. | இந்த உணவை வைத்திருக்க வேண்டாம். ஒருங்கிணைப்பாளர் எடுத்தலைப் பாதுகாப்பாக ரத்து செய்தார். முயற்சிக்கு நன்றி. |
| d6.problem | Something changed? Tell the coordinator | යමක් වෙනස් වුණාද? සම්බන්ධීකාරකට කියන්න | ஏதாவது மாறியதா? ஒருங்கிணைப்பாளரிடம் சொல்லுங்கள் |
| d6.problem_toast | The coordinator has been told. | සම්බන්ධීකාරකට දැනුම් දුන්නා. | ஒருங்கிணைப்பாளருக்குத் தெரிவிக்கப்பட்டது. |
| d6.impact | See the impact | බලපෑම බලන්න | தாக்கத்தைப் பார் |
| d6.none | No donation to track yet. | බැලීමට තවම පරිත්‍යාගයක් නැත. | பின்தொடர இன்னும் நன்கொடை இல்லை. |
| tr.submitted | Submitted | යොමු කළා | சமர்ப்பிக்கப்பட்டது |
| tr.check | Food check passed | ආහාර පරීක්ෂාව සමත් | உணவுச் சோதனையில் தேர்ச்சி |
| tr.check_sub | Rules + coordinator check | නීති + සම්බන්ධීකාරක පරීක්ෂාව | விதிகள் + ஒருங்கிணைப்பாளர் சரிபார்ப்பு |
| tr.check_wait | A coordinator is checking the food | සම්බන්ධීකාරකයෙකු ආහාර පරීක්ෂා කරයි | ஒருங்கிணைப்பாளர் உணவைச் சரிபார்க்கிறார் |
| tr.check_wait_sub | Cooked meals always get a human check. | පිසූ ආහාර සැමවිටම මිනිසෙකු පරීක්ෂා කරයි. | சமைத்த உணவை எப்போதும் ஒருவர் சரிபார்ப்பார். |
| tr.matched | Matched: {kitchen} | ගැළපුණා: {kitchen} | பொருந்தியது: {kitchen} |
| tr.matched_wait | Matching with a kitchen | කුස්සියකට ගළපමින් | சமையலகத்துடன் பொருத்துகிறது |
| tr.volunteer | Volunteer on the way | ස්වේච්ඡා සේවකයා එමින් | தன்னார்வலர் வருகிறார் |
| tr.volunteer_sub | {name} accepted. | {name} පිළිගත්තා. | {name} ஏற்றார். |
| tr.volunteer_sub2 | {declined} couldn't go (no problem). {name} accepted. | {declined}ට යා නොහැකි විය (කමක් නැත). {name} පිළිගත්තා. | {declined} செல்ல முடியவில்லை (பரவாயில்லை). {name} ஏற்றார். |
| tr.volunteer_wait | Finding a volunteer | ස්වේච්ඡා සේවකයෙකු සොයමින් | தன்னார்வலரைத் தேடுகிறது |
| tr.volunteer_wait_sub | Offered to volunteers who fit, one at a time. | ගැළපෙන ස්වේච්ඡා සේවකයින්ට එකින් එක ලබා දෙයි. | பொருந்தும் தன்னார்வலர்களுக்கு ஒவ்வொருவராக வழங்கப்படுகிறது. |
| tr.picked | Picked up | ලබාගත්තා | எடுக்கப்பட்டது |
| tr.picked_sub | The volunteer ticks the pickup checklist | ස්වේච්ඡා සේවකයා ලැයිස්තුව සලකුණු කරයි | தன்னார்வலர் சரிபார்ப்புப் பட்டியலைக் குறிக்கிறார் |
| tr.delivered | Delivered and checked | ලැබී පරීක්ෂා කළා | சேர்ந்து சரிபார்க்கப்பட்டது |
| tr.delivered_sub | The kitchen counts what it accepts | කුස්සිය පිළිගන්නා දේ ගණන් කරයි | சமையலகம் ஏற்பதைக் கணக்கிடுகிறது |
| tr.delivered_done | {a} accepted · {r} turned away | {a}ක් පිළිගත්තා · {r}ක් ප්‍රතික්ෂේප | {a} ஏற்கப்பட்டது · {r} நிராகரிப்பு |
| d7.eyebrow | Food check result | ආහාර පරීක්ෂාවේ ප්‍රතිඵලය | உணவுச் சோதனை முடிவு |
| d7.blocked_1 | 1 item can't be shared | අයිතම 1ක් බෙදිය නොහැක | 1 பொருளைப் பகிர முடியாது |
| d7.blocked_n | {n} items can't be shared | අයිතම {n}ක් බෙදිය නොහැක | {n} பொருட்களைப் பகிர முடியாது |
| d7.blocked_sub | Your other food can still go out tonight. | ඔබේ අනෙක් ආහාර අද රෑම යැවිය හැක. | உங்கள் மற்ற உணவை இன்றிரவே அனுப்பலாம். |
| d7.blocked_sub_none | Nothing in this listing can be shared tonight. | මෙම ලැයිස්තුවේ කිසිවක් අද රෑ බෙදිය නොහැක. | இந்தப் பட்டியலில் எதையும் இன்றிரவு பகிர முடியாது. |
| d7.rule | Rule: cooked meals must be hot (60 °C or more) or chilled (5 °C or less), with a measured temperature. | නීතිය: පිසූ ආහාර මැනූ උෂ්ණත්වයකින් උණුසුම් (60 °C හෝ වැඩි) හෝ ශීතල (5 °C හෝ අඩු) විය යුතුයි. | விதி: சமைத்த உணவு அளந்த வெப்பநிலையுடன் சூடாக (60 °C அல்லது அதிகம்) அல்லது குளிர்ச்சியாக (5 °C அல்லது குறைவு) இருக்க வேண்டும். |
| d7.send_others | Send the other items only | අනෙක් අයිතම පමණක් යවන්න | மற்ற பொருட்களை மட்டும் அனுப்பு |
| d7.change | Change the details | විස්තර වෙනස් කරන්න | விவரங்களை மாற்று |
| d7.thanks | Thank you for checking first. Starting rule, to be reviewed by a food-safety expert. | මුලින්ම පරීක්ෂා කළාට ස්තූතියි. ආරම්භක නීතියකි, ආහාර සුරක්ෂිතතා විශේෂඥයෙකු සමාලෝචනය කළ යුතුයි. | முதலில் சரிபார்த்ததற்கு நன்றி. தொடக்க விதி, உணவுப் பாதுகாப்பு நிபுணர் மதிப்பாய்வு செய்ய வேண்டும். |
| d7.can_share | Can be shared | බෙදිය හැක | பகிரலாம் |
| d7.info_1 | One detail is missing | එක් විස්තරයක් අඩුයි | ஒரு விவரம் இல்லை |
| d7.info_n | {n} details are missing | විස්තර {n}ක් අඩුයි | {n} விவரங்கள் இல்லை |
| d7.info_sub | Add it and we check again straight away. | එය එක් කළ විගස අපි නැවත පරීක්ෂා කරමු. | அதைச் சேர்த்தவுடன் மீண்டும் சரிபார்ப்போம். |
| d7.fix | Fix and check again | නිවැරදි කර නැවත පරීක්ෂා කරන්න | திருத்தி மீண்டும் சரிபார் |
| d7.saved | Everything else you entered is saved. | ඔබ ඇතුළත් කළ අනෙක් සියල්ල සුරැකී ඇත. | நீங்கள் உள்ளிட்ட மற்றவை எல்லாம் சேமிக்கப்பட்டுள்ளன. |
| d7.passed | Passed | සමත් | தேர்ச்சி |
| d8.eyebrow | Your impact · {id} | ඔබේ බලපෑම · {id} | உங்கள் தாக்கம் · {id} |
| d8.title | {n} items reached people | අයිතම {n}ක් මිනිසුන්ට ලැබුණා | {n} பொருட்கள் மக்களைச் சேர்ந்தன |
| d8.title_wait | Waiting for the kitchen's check | කුස්සියේ පරීක්ෂාව බලාපොරොත්තුවෙන් | சமையலகத்தின் சரிபார்ப்புக்காகக் காத்திருக்கிறது |
| d8.sub | Confirmed by {kitchen} at {time}. | {time}ට {kitchen} තහවුරු කළා. | {time}-க்கு {kitchen} உறுதிப்படுத்தியது. |
| d8.sub_wait | Impact counts only after the kitchen checks the food. | කුස්සිය ආහාර පරීක්ෂා කළ පසු පමණක් බලපෑම ගණන් ගනී. | சமையலகம் உணவைச் சரிபார்த்த பின்பே தாக்கம் கணக்கிடப்படும். |
| d8.confirmed | Confirmed | තහවුරුයි | உறுதி |
| d8.turned | Turned away | ප්‍රතික්ෂේප | நிராகரிப்பு |
| d8.waiting | Waiting | බලාපොරොත්තුවෙන් | காத்திருப்பு |
| d8.receipt | From the kitchen's receipt check | කුස්සියේ ලැබීම පරීක්ෂාවෙන් | சமையலகத்தின் பெறுதல் சோதனையிலிருந்து |
| d8.row | {a} of {n} {name} accepted | {name} {n}න් {a}ක් පිළිගත්තා | {name} {n}-இல் {a} ஏற்கப்பட்டது |
| d8.row_rej | {r} turned away: {reason} | {r}ක් ප්‍රතික්ෂේප: {reason} | {r} நிராகரிப்பு: {reason} |
| d8.tip_pack | Tip: pack bread and buns in sealed boxes, like your rice. They travel better. | උපදෙස: ඔබේ බත් මෙන් පාන් සහ බනිස් වසා ඇති පෙට්ටිවල දාන්න. ඒවා හොඳින් ගෙන යා හැක. | குறிப்பு: உங்கள் சோறு போல ரொட்டி, பன்களை மூடிய பெட்டிகளில் வையுங்கள். நன்றாகக் கொண்டு செல்லலாம். |
| d8.tip_temp | Tip: keep hot food in hot holding until the volunteer arrives. | උපදෙස: ස්වේච්ඡා සේවකයා එන තුරු උණුසුම් ආහාර උණුසුම්ව තබන්න. | குறிப்பு: தன்னார்வலர் வரும் வரை சூடான உணவைச் சூடாக வையுங்கள். |
| d8.tip_late | Tip: list food as early as you can, so it reaches the kitchen in time. | උපදෙස: ආහාර කාලයට කුස්සියට ලැබෙන්න හැකි ඉක්මනින් දාන්න. | குறிப்பு: உணவு நேரத்துக்குச் சமையலகத்தை அடைய முடிந்தவரை விரைவில் பட்டியலிடுங்கள். |
| d8.tip_other | Tip: check the food just before the volunteer arrives. | උපදෙස: ස්වේච්ඡා සේවකයා එන්න ටිකකට පෙර ආහාර පරීක්ෂා කරන්න. | குறிப்பு: தன்னார்வலர் வருவதற்குச் சற்று முன் உணவைச் சரிபாருங்கள். |
| d8.note_from | Note from {kitchen} | {kitchen} ගෙන් සටහනක් | {kitchen}-இடமிருந்து குறிப்பு |
| d8.note | "Thank you, {donor}. The food arrived safely and was shared tonight." | "ස්තූතියි, {donor}. ආහාර ආරක්ෂිතව ලැබී අද රෑ බෙදා දුන්නා." | "நன்றி, {donor}. உணவு பாதுகாப்பாக வந்து இன்றிரவு பகிரப்பட்டது." |
| d8.privacy | We never share who received the food. | ආහාර ලැබුණේ කාටදැයි අපි කිසිදා බෙදා නොගනිමු. | உணவைப் பெற்றவர் யார் என்பதை நாங்கள் ஒருபோதும் பகிர்வதில்லை. |
| d8.level | {level} partner | {level} හවුල්කරු | {level} கூட்டாளர் |
| d8.level_next | {n} more complete listings to reach {level} | {level} වෙත යාමට තවත් සම්පූර්ණ ලැයිස්තු {n}ක් | {level} அடைய இன்னும் {n} முழுமையான பட்டியல்கள் |
| d8.level_top | You're at the top level. Thank you! | ඔබ ඉහළම මට්ටමේ සිටී. ස්තූතියි! | நீங்கள் மிக உயர்ந்த நிலையில் உள்ளீர்கள். நன்றி! |
| d8.listings | Complete listings | සම්පූර්ණ ලැයිස්තු | முழுமையான பட்டியல்கள் |
| d8.ontime | Ready on time | කාලයට සූදානම් | நேரத்துக்குத் தயார் |
| d8.level_rule | Levels come from complete listings and being ready on time. Never from how much you give. | මට්ටම් ලැබෙන්නේ සම්පූර්ණ ලැයිස්තු සහ කාලයට සූදානම් වීමෙනි. ඔබ කොපමණ දෙනවාද යන්නෙන් කිසිදා නොවේ. | நிலைகள் முழுமையான பட்டியல்கள், நேரத்துக்குத் தயாராக இருப்பதிலிருந்து வருகின்றன. நீங்கள் எவ்வளவு கொடுக்கிறீர்கள் என்பதிலிருந்து ஒருபோதும் அல்ல. |
| d8.mission | Dehiwala community mission | දෙහිවල ප්‍රජා මෙහෙයුම | தெஹிவளை சமூக இலக்கு |
| d8.mission_sub | {n} of {target} confirmed this month | මේ මාසයේ {target}න් {n}ක් තහවුරුයි | இந்த மாதம் {target}-இல் {n} உறுதி |
| d8.mission_link | See community missions | ප්‍රජා මෙහෙයුම් බලන්න | சமூக இலக்குகளைப் பார் |
| d8.regular_title | Give at a regular time? | නිතිපතා වේලාවකට දෙනවාද? | வழக்கமான நேரத்தில் கொடுக்கவா? |
| d8.regular_sub | For example weekdays around 9 PM. Kitchens can plan ahead. | උදාහරණයක් ලෙස සතියේ දිනවල රෑ 9 පමණ. කුස්සිවලට කලින් සැලසුම් කළ හැක. | எ.கா. வார நாட்களில் இரவு 9 மணியளவில். சமையலகங்கள் முன்கூட்டியே திட்டமிடலாம். |
| d8.regular_btn | Set a regular time | නිතිපතා වේලාවක් සකසන්න | வழக்கமான நேரத்தை அமை |
| d8.regular_days | Which days? | කුමන දිනද? | எந்த நாட்கள்? |
| d8.regular_time | About what time? | දළ වශයෙන් කීයටද? | சுமார் எந்த நேரம்? |
| d8.days_weekdays | Weekdays | සතියේ දින | வார நாட்கள் |
| d8.days_everyday | Every day | සෑම දිනම | ஒவ்வொரு நாளும் |
| d8.days_weekends | Weekends | සති අන්ත | வார இறுதி |
| d8.regular_set | Regular time: {days}, around {time} | නිතිපතා වේලාව: {days}, {time} පමණ | வழக்கமான நேரம்: {days}, சுமார் {time} |
| d8.regular_save | Save | සුරකින්න | சேமி |
| d8.regular_toast | Saved. Kitchens nearby can plan for it. | සුරැකුණා. ළඟ කුස්සිවලට ඒ අනුව සැලසුම් කළ හැක. | சேமிக்கப்பட்டது. அருகிலுள்ள சமையலகங்கள் அதற்கேற்பத் திட்டமிடலாம். |
| d8.regular_note | Prototype: saved on this phone only. | මූලාකෘතිය: මෙම දුරකථනයේ පමණක් සුරැකේ. | முன்மாதிரி: இந்தத் தொலைபேசியில் மட்டும் சேமிக்கப்படும். |
| d8.foot | Counts only food the kitchen accepted. Sample data. | කුස්සිය පිළිගත් ආහාර පමණක් ගණන් ගනී. නියැදි දත්ත. | சமையலகம் ஏற்ற உணவு மட்டுமே கணக்கிடப்படும். மாதிரித் தரவு. |
| d8.none | Your impact shows here once a kitchen checks your food. | කුස්සියක් ඔබේ ආහාර පරීක්ෂා කළ පසු ඔබේ බලපෑම මෙහි පෙනේ. | சமையலகம் உங்கள் உணவைச் சரிபார்த்தவுடன் உங்கள் தாக்கம் இங்கே தெரியும். |
| s0.donor_text | Lotus Family Restaurant lists spare food · D1–D8 | Lotus Family Restaurant ඉතිරි ආහාර දමයි · D1–D8 | Lotus Family Restaurant மீதமுள்ள உணவைப் பட்டியலிடுகிறது · D1–D8 |
| s0.story_title | Follow one donation | එක් පරිත්‍යාගයක් අනුගමනය කරන්න | ஒரு நன்கொடையைப் பின்தொடருங்கள் |
| s0.story_sub | Story mode for judges and testers · 9 steps · about 4 minutes | විනිසුරුවන් සහ පරීක්ෂකයින් සඳහා කතා ආකාරය · පියවර 9 · විනාඩි 4ක් පමණ | நடுவர்கள், சோதனையாளர்களுக்கான கதை முறை · 9 படிகள் · சுமார் 4 நிமிடம் |
| s0.story_tap | Step {n}: tap the highlighted portal below to start | පියවර {n}: ආරම්භ කිරීමට පහත උද්දීපනය කළ ද්වාරය ඔබන්න | படி {n}: தொடங்க கீழே உள்ள முன்னிலைப்படுத்திய போர்ட்டலைத் தட்டவும் |
| s0.story_here | Start here | මෙතැනින් අරඹන්න | இங்கே தொடங்கு |
| s0.or_role | Or open one portal | නැත්නම් එක් ද්වාරයක් විවෘත කරන්න | அல்லது ஒரு பகுதியைத் திறக்கவும் |
| s0.settings | Demo settings | ඩෙමෝ සැකසුම් | டெமோ அமைப்புகள் |
| s0.lowdata | Low-data mode | අඩු දත්ත ආකාරය | குறைந்த தரவு முறை |
| s0.lowdata_sub | No images, system fonts, plain lists | රූප නැත, පද්ධති අකුරු, සරල ලැයිස්තු | படங்கள் இல்லை, கணினி எழுத்துருக்கள், எளிய பட்டியல்கள் |
| s0.offline | Pretend to be offline (E6) | නොබැඳි ලෙස පෙන්වන්න (E6) | இணைப்பில் இல்லாதது போல் காட்டு (E6) |
| s0.offline_sub | Actions are saved and sync later | ක්‍රියා සුරැකී පසුව යාවත්කාලීන වේ | செயல்கள் சேமிக்கப்பட்டு பின்னர் ஒத்திசைக்கப்படும் |
| story.open_donor | Open donor portal | පරිත්‍යාගශීලී ද්වාරය විවෘත කරන්න | நன்கொடையாளர் பகுதியைத் திற |
| story.skip | Skip to step 3 (demo) | පියවර 3ට යන්න (ඩෙමෝ) | படி 3-க்குச் செல் (டெமோ) |
| demo.t1 | Donor: list food | පරිත්‍යාගශීලී: ආහාර දාන්න | நன்கொடையாளர்: உணவைப் பட்டியலிடு |
| demo.t1_done | Ready: open the Donor portal and list the food (T1, S1) | සූදානම්: පරිත්‍යාගශීලී ද්වාරය විවෘත කර ආහාර දාන්න (T1, S1) | தயார்: நன்கொடையாளர் பகுதியைத் திறந்து உணவைப் பட்டியலிடுங்கள் (T1, S1) |
| demo.t6 | Donor: see impact | පරිත්‍යාගශීලී: බලපෑම බලන්න | நன்கொடையாளர்: தாக்கத்தைப் பார் |
| demo.t6_done | Ready: the food was delivered and checked (T6) | සූදානම්: ආහාර ලැබී පරීක්ෂා කළා (T6) | தயார்: உணவு சேர்ந்து சரிபார்க்கப்பட்டது (T6) |
| d7.coord_said | The coordinator checked it: {note} | සම්බන්ධීකාරක පරීක්ෂා කළා: {note} | ஒருங்கிணைப்பாளர் சரிபார்த்தார்: {note} |
| d7.coord_asks | The coordinator asks: {note} | සම්බන්ධීකාරක අසයි: {note} | ஒருங்கிணைப்பாளர் கேட்கிறார்: {note} |
| story.note | Start at the donor portal, or skip to step 2 to begin with tonight's sample listings. Use Reset demo to start again. | පරිත්‍යාගශීලී ද්වාරයෙන් අරඹන්න, නැත්නම් අද රෑ නියැදි ලැයිස්තු සමඟ පියවර 2ට යන්න. නැවත ඇරඹීමට Reset demo භාවිත කරන්න. | நன்கொடையாளர் பகுதியில் தொடங்குங்கள், அல்லது இன்றிரவு மாதிரிப் பட்டியல்களுடன் படி 2-க்குச் செல்லுங்கள். மீண்டும் தொடங்க Reset demo-ஐப் பயன்படுத்துங்கள். |
| story.skip | Skip to step 2 (sample listings) | පියවර 2ට යන්න (නියැදි ලැයිස්තු) | படி 2-க்குச் செல் (மாதிரிப் பட்டியல்கள்) |
| story.demo_time | Demo evening · it is {time} in the story | ඩෙමෝ සවස · කතාවේ වේලාව {time} | டெமோ மாலை · கதையில் நேரம் {time} |
| d6.demo_time | demo time {time} | ඩෙමෝ වේලාව {time} | டெமோ நேரம் {time} |
| d8.waiting_title | Waiting for the kitchen's receipt check | කුස්සියේ ලැබීම පරීක්ෂාව බලාපොරොත්තුවෙන් | சமையலகத்தின் பெறுதல் சோதனைக்காகக் காத்திருக்கிறது |
| d8.waiting_note | When the kitchen checks your food, you will see here how much it accepted and the reason for anything it turned away. | කුස්සිය ඔබේ ආහාර පරීක්ෂා කළ පසු, එය කොපමණ පිළිගත්තාද සහ ප්‍රතික්ෂේප කළ දේට හේතුව මෙහි පෙනේ. | சமையலகம் உங்கள் உணவைச் சரிபார்த்ததும், எவ்வளவு ஏற்றது, நிராகரித்தவற்றுக்கான காரணம் இங்கே தெரியும். |

## Volunteer V1–V8 and G1 (Member 03's screens, translated by Member 02 on 13 Dec)

| Key | English | සිංහල (draft) | தமிழ் (draft) |
|---|---|---|---|
| v.role | Volunteer | ස්වේච්ඡා සේවක | தன்னார்வலர் |
| v.safe_by | Safe by {time} | {time} දක්වා ආරක්ෂිතයි | {time} வரை பாதுகாப்பானது |
| v.nav_missions | Missions | මෙහෙයුම් | பணிகள் |
| v.nav_availability | Availability | ලබා ගත හැකි වේලාව | கிடைக்கும் நேரம் |
| v.nav_profile | Profile | පැතිකඩ | சுயவிவரம் |
| v.phone_of | Demo · phone of | ඩෙමෝ · දුරකථනය | டெமோ · தொலைபேசி |
| v.continue_as | Continue on {name}'s phone (demo) | {name}ගේ දුරකථනයෙන් ඉදිරියට (ඩෙමෝ) | {name}-இன் தொலைபேசியில் தொடர்க (டெமோ) |
| v.veh_bike | Bike | බයිසිකලය | சைக்கிள் |
| v.veh_car | Car | කාරය | கார் |
| v.veh_walk | Walk | පයින් | நடை |
| v.veh_bus | Bus | බස් | பேருந்து |
| v.by | by {vehicle} | {vehicle} මගින් | {vehicle} மூலம் |
| v.min_by | {n} min by {vehicle} | {vehicle} මගින් විනාඩි {n} | {vehicle} மூலம் {n} நிமி |
| v.saved_offline | Saved on this phone. It will send when you are back online. | මෙම දුරකථනයේ සුරැකුණා. නැවත සම්බන්ධ වූ විට යවනු ලැබේ. | இந்தத் தொலைபேசியில் சேமிக்கப்பட்டது. மீண்டும் இணைந்ததும் அனுப்பப்படும். |
| v.hot | Hot food | උණුසුම් ආහාර | சூடான உணவு |
| v.from | From | සිට | இருந்து |
| v.to | To | දක්වා | வரை |
| v.pickup | Pickup | ලබාගැනීම | எடுத்தல் |
| v.items_n | {n} items | අයිතම {n} | {n} பொருட்கள் |
| v.about_kg | about {kg} kg | කි.ග්‍රෑ. {kg} පමණ | சுமார் {kg} கிலோ |
| v.min_n | {n} min | විනාඩි {n} | {n} நிமி |
| v.cant_now | You can't take this right now | ඔබට මෙය දැන් ගත නොහැක | இதை இப்போது நீங்கள் எடுக்க முடியாது |
| v.change_avail | Change availability | ලබා ගත හැකි වේලාව වෙනස් කරන්න | கிடைக்கும் நேரத்தை மாற்று |
| v.back | Back to missions | මෙහෙයුම් වෙත ආපසු | பணிகளுக்குத் திரும்பு |
| v.sample | Sample data · simulated AI (rules + sample data) | නියැදි දත්ත · අනුකරණය කළ AI (නීති + නියැදි දත්ත) | மாதிரித் தரவு · உருவகப்படுத்திய AI (விதிகள் + மாதிரித் தரவு) |
| v.sim | Simulated AI: rules + sample data | අනුකරණය කළ AI: නීති + නියැදි දත්ත | உருவகப்படுத்திய AI: விதிகள் + மாதிரித் தரவு |
| v.less | Less | අඩු කරන්න | குறை |
| v.more | More | වැඩි කරන්න | கூட்டு |
| v.bag_yes | insulated bag | තාප පරිවාරක බෑගය ඇත | வெப்பக் காப்புப் பை உள்ளது |
| v.bag_no | no insulated bag | තාප පරිවාරක බෑගයක් නැත | வெப்பக் காப்புப் பை இல்லை |
| v.why_close | You can't reach the pickup before it closes at {time} | {time}ට වැසීමට පෙර ඔබට ලබාගන්නා තැනට යා නොහැක | {time}-க்கு மூடும் முன் நீங்கள் எடுக்கும் இடத்தை அடைய முடியாது |
| v.why_free | It ends after you are free: you'd reach the kitchen at {arrive}, you're free until {free} | ඔබ නිදහස් කාලයෙන් පසු අවසන් වේ: ඔබ {arrive}ට කුස්සියට ළඟා වේ, ඔබ නිදහස් {free} දක්වා පමණි | நீங்கள் இலவசமாக இருக்கும் நேரத்திற்குப் பின் முடியும்: {arrive}-க்கு சமையலகத்தை அடைவீர்கள், {free} வரை மட்டுமே இலவசம் |
| v.why_heavy | Too heavy: the load is about {kg} kg and you can carry {cap} kg | බර වැඩියි: භාරය කි.ග්‍රෑ. {kg} පමණ, ඔබට ගෙන යා හැක්කේ කි.ග්‍රෑ. {cap} | அதிக எடை: சுமை சுமார் {kg} கிலோ, நீங்கள் {cap} கிலோ மட்டுமே சுமக்கலாம் |
| v.why_car | Needs a car: the load is about {kg} kg and you can carry {cap} kg | කාරයක් අවශ්‍යයි: භාරය කි.ග්‍රෑ. {kg} පමණ, ඔබට ගෙන යා හැක්කේ කි.ග්‍රෑ. {cap} | கார் தேவை: சுமை சுமார் {kg} கிலோ, நீங்கள் {cap} கிலோ மட்டுமே சுமக்கலாம் |
| v.why_bag | Needs an insulated bag to keep the hot food hot | උණුසුම් ආහාර උණුසුම්ව තබා ගැනීමට තාප පරිවාරක බෑගයක් අවශ්‍යයි | சூடான உணவைச் சூடாக வைக்க வெப்பக் காப்புப் பை தேவை |
| v.why_safe | You can't reach the kitchen 15 minutes before the safe-by time ({time}) | ආරක්ෂිත කාලයට ({time}) විනාඩි 15කට පෙර ඔබට කුස්සියට යා නොහැක | பாதுகாப்பு நேரத்திற்கு ({time}) 15 நிமிடம் முன் சமையலகத்தை அடைய முடியாது |
| v.points_rule | +10 when you and the kitchen both confirm the handover. Same for every mission, up to 50 a day. | ඔබ සහ කුස්සිය දෙදෙනාම භාරදීම තහවුරු කළ විට +10. සෑම මෙහෙයුමකටම එකමයි, දිනකට 50 දක්වා. | நீங்களும் சமையலகமும் ஒப்படைப்பை உறுதிப்படுத்தும்போது +10. ஒவ்வொரு பணிக்கும் ஒரே அளவு, நாளுக்கு 50 வரை. |
| v.badge_first_handover | First handover | පළමු භාරදීම | முதல் ஒப்படைப்பு |
| v.badge_first_handover_rule | 1 handover the kitchen confirmed | කුස්සිය තහවුරු කළ භාරදීම් 1 | சமையலகம் உறுதிப்படுத்திய 1 ஒப்படைப்பு |
| v.badge_ten_handovers | 10 verified handovers | තහවුරු කළ භාරදීම් 10 | உறுதிப்படுத்திய 10 ஒப்படைப்புகள் |
| v.badge_ten_handovers_rule | 10 handovers the kitchen confirmed | කුස්සිය තහවුරු කළ භාරදීම් 10 | சமையலகம் உறுதிப்படுத்திய 10 ஒப்படைப்புகள் |
| v.badge_safe_handling | Safe-handling basics | ආරක්ෂිතව හැසිරවීමේ මූලික කරුණු | பாதுகாப்பாகக் கையாளும் அடிப்படைகள் |
| v.badge_safe_handling_rule | Short training, not a certificate | කෙටි පුහුණුවක්, සහතිකයක් නොවේ | குறுகிய பயிற்சி, சான்றிதழ் அல்ல |
| v.badge_crew_founder | Crew founder | කණ්ඩායම ආරම්භකයා | குழு நிறுவுநர் |
| v.badge_crew_founder_rule | Start a crew in your area | ඔබේ ප්‍රදේශයේ කණ්ඩායමක් අරඹන්න | உங்கள் பகுதியில் ஒரு குழுவைத் தொடங்குங்கள் |
| v1.title | When can you help? | ඔබට උදව් කළ හැක්කේ කවදාද? | நீங்கள் எப்போது உதவலாம்? |
| v1.sub | We only show missions that fit you. Change this any time. | ඔබට ගැළපෙන මෙහෙයුම් පමණක් පෙන්වමු. ඕනෑම වේලාවක වෙනස් කරන්න. | உங்களுக்குப் பொருந்தும் பணிகளை மட்டுமே காட்டுவோம். எப்போது வேண்டுமானாலும் மாற்றலாம். |
| v1.free | Free until | නිදහස් වේලාව දක්වා | இலவசமாக இருக்கும் நேரம் வரை |
| v1.today | {time} today | අද {time} | இன்று {time} |
| v1.travel | How will you travel? | ඔබ ගමන් කරන්නේ කෙසේද? | எப்படிப் பயணம் செய்வீர்கள்? |
| v1.carry | I can carry (kg) | මට ගෙන යා හැකි බර (කි.ග්‍රෑ.) | நான் சுமக்கக்கூடியது (கிலோ) |
| v1.guess | A guess is fine | අනුමානයක් ප්‍රමාණවත් | ஒரு மதிப்பீடு போதும் |
| v1.bag | I have an insulated bag | මට තාප පරිවාරක බෑගයක් ඇත | என்னிடம் வெப்பக் காப்புப் பை உள்ளது |
| v1.bag_help | Needed for hot cooked food. | උණුසුම් පිසූ ආහාර සඳහා අවශ්‍යයි. | சூடான சமைத்த உணவுக்குத் தேவை. |
| v1.area | Area | ප්‍රදේශය | பகுதி |
| v1.save | Save and see missions | සුරකින්න, මෙහෙයුම් බලන්න | சேமித்து பணிகளைப் பார் |
| v1.saved | Availability saved | ලබා ගත හැකි වේලාව සුරැකුණා | கிடைக்கும் நேரம் சேமிக்கப்பட்டது |
| v2.title | Missions for you, {name} | {name}, ඔබට මෙහෙයුම් | {name}, உங்களுக்கான பணிகள் |
| v2.sub | Matched to: free until {time} · {vehicle} · up to {kg} kg · {bag} | ගැළපුවේ: {time} දක්වා නිදහස් · {vehicle} · කි.ග්‍රෑ. {kg} දක්වා · {bag} | பொருத்தியது: {time} வரை இலவசம் · {vehicle} · {kg} கிலோ வரை · {bag} |
| v2.pickup_from | pickup from | ලබාගැනීම ආරම්භය | எடுக்கத் தொடக்கம் |
| v2.offered | Offered to you · reply within {time} | ඔබට පිරිනමා ඇත · {time} ඇතුළත පිළිතුරු දෙන්න | உங்களுக்கு வழங்கப்பட்டது · {time}-க்குள் பதிலளியுங்கள் |
| v2.view | View mission | මෙහෙයුම බලන්න | பணியைப் பார் |
| v2.aria_offer | Offer: {title} | යෝජනාව: {title} | வழங்கல்: {title} |
| v2.aria_open | Open mission: {title} | විවෘත මෙහෙයුම: {title} | திறந்த பணி: {title} |
| v2.aria_nofit | Doesn't fit you: {title} | ඔබට නොගැළපේ: {title} | உங்களுக்குப் பொருந்தாது: {title} |
| v2.note_delivered | Hope Kitchen's mission was delivered tonight. | Hope Kitchen මෙහෙයුම අද රෑ භාර දුන්නා. | Hope Kitchen பணி இன்றிரவு ஒப்படைக்கப்பட்டது. |
| v2.note_noone | Nobody accepted Hope Kitchen's mission; the coordinator was alerted. | Hope Kitchen මෙහෙයුම කිසිවෙක් පිළිගත්තේ නැත; සම්බන්ධීකාරකට දැනුම් දුන්නා. | Hope Kitchen பணியை யாரும் ஏற்கவில்லை; ஒருங்கிணைப்பாளருக்குத் தெரிவிக்கப்பட்டது. |
| v2.note_waiting | Hope Kitchen's mission is waiting for the coordinator's check. | Hope Kitchen මෙහෙයුම සම්බන්ධීකාරකගේ පරීක්ෂාව එනතුරු රැඳී ඇත. | Hope Kitchen பணி ஒருங்கிணைப்பாளரின் சோதனைக்குக் காத்திருக்கிறது. |
| v2.note_idle | Hope Kitchen's mission is not with a volunteer right now. | Hope Kitchen මෙහෙයුම දැනට කිසිදු ස්වේච්ඡා සේවකයෙකු සතු නැත. | Hope Kitchen பணி இப்போது எந்தத் தன்னார்வலரிடமும் இல்லை. |
| v2.restart | Offer it to Sachini again (restarts the demo) | නැවත සචිනිට පිරිනමන්න (ඩෙමෝව නැවත අරඹයි) | மீண்டும் சச்சினிக்கு வழங்கு (டெமோ மீண்டும் தொடங்கும்) |
| v2.restart_toast | Hope Kitchen's mission is offered to Sachini again | Hope Kitchen මෙහෙයුම නැවත සචිනිට පිරිනමා ඇත | Hope Kitchen பணி மீண்டும் சச்சினிக்கு வழங்கப்பட்டது |
| v2.accepted_go | Accepted · go to pickup | පිළිගත්තා · ලබාගැනීමට යන්න | ஏற்கப்பட்டது · எடுக்கச் செல்லுங்கள் |
| v2.picked_go | Picked up · go to the kitchen | රැගෙන ගියා · කුස්සියට යන්න | எடுக்கப்பட்டது · சமையலகத்திற்குச் செல்லுங்கள் |
| v2.go_pickup | Go to pickup checklist | ලබාගැනීමේ ලැයිස්තුවට යන්න | எடுக்கும் சரிபார்ப்புப் பட்டியலுக்குச் செல் |
| v2.go_handover | Go to handover | භාරදීමට යන්න | ஒப்படைப்புக்குச் செல் |
| v2.open | Open missions you can take ({n}) | ඔබට ගත හැකි විවෘත මෙහෙයුම් ({n}) | நீங்கள் எடுக்கக்கூடிய திறந்த பணிகள் ({n}) |
| v2.nofit | Don't fit you right now ({n}) | දැනට ඔබට නොගැළපේ ({n}) | இப்போது உங்களுக்குப் பொருந்தாதவை ({n}) |
| v2.nofit_help | Change your availability and these may move up to the missions you can take. | ඔබේ වේලාව වෙනස් කළොත් මේවා ඔබට ගත හැකි මෙහෙයුම් අතරට එන්න පුළුවන්. | உங்கள் நேரத்தை மாற்றினால் இவை நீங்கள் எடுக்கக்கூடிய பணிகளில் சேரலாம். |
| v2.none | No missions right now | දැනට මෙහෙයුම් නැත | இப்போது பணிகள் இல்லை |
| v2.none_help | Missions show here when a donor lists food near you. | ඔබ ළඟ පරිත්‍යාගශීලියෙක් ආහාර ලැයිස්තුගත කළ විට මෙහෙයුම් මෙහි පෙන්වයි. | உங்களுக்கு அருகில் ஒரு நன்கொடையாளர் உணவைப் பட்டியலிடும்போது பணிகள் இங்கே தோன்றும். |
| v3.taken | Mission taken. The pickup address is now shown. | මෙහෙයුම ගත්තා. ලබාගන්නා ලිපිනය දැන් පෙන්වයි. | பணி எடுக்கப்பட்டது. எடுக்கும் முகவரி இப்போது காட்டப்படுகிறது. |
| v3.taken_other | Someone else took this mission first. | මෙම මෙහෙයුම වෙනත් අයෙක් මුලින් ගත්තා. | இந்தப் பணியை வேறொருவர் முதலில் எடுத்தார். |
| v3.r_free | free until {time} | {time} දක්වා නිදහස් | {time} வரை இலவசம் |
| v3.r_bag | have an insulated bag | තාප පරිවාරක බෑගයක් ඇත | வெப்பக் காப்புப் பை உள்ளது |
| v3.r_near | are about {n} min from the pickup | ලබාගන්නා තැනට විනාඩි {n} පමණ දුරින් | எடுக்கும் இடத்திலிருந்து சுமார் {n} நிமி தொலைவில் |
| v3.you_are | You are {list}. | ඔබ {list}. | நீங்கள் {list}. |
| v3.hot_sub | Hot cooked food · keep it hot | උණුසුම් පිසූ ආහාර · උණුසුම්ව තබන්න | சூடான சமைத்த உணவு · சூடாக வைத்திருங்கள் |
| v3.where | Where | කොහේද | எங்கே |
| v3.address_after | Exact address shown after you accept | පිළිගත් පසු නිවැරදි ලිපිනය පෙන්වයි | ஏற்ற பிறகு சரியான முகவரி காட்டப்படும் |
| v3.what | When and what | කවදා සහ මොනවාද | எப்போது, என்ன |
| v3.hot_tag | · hot | · උණුසුම් | · சூடு |
| v3.allergens | Allergens (as declared) | ආසාත්මිකතා (ප්‍රකාශ කළ පරිදි) | ஒவ்வாமைப் பொருட்கள் (அறிவித்தபடி) |
| v3.keep_hot | Keep the hot food in the insulated bag. Do not open the boxes. | උණුසුම් ආහාර තාප පරිවාරක බෑගයේ තබන්න. පෙට්ටි විවෘත නොකරන්න. | சூடான உணவை வெப்பக் காப்புப் பையில் வையுங்கள். பெட்டிகளைத் திறக்க வேண்டாம். |
| v3.why | Why you | ඇයි ඔබ | ஏன் நீங்கள் |
| v3.reply | Reply to the offer | යෝජනාවට පිළිතුරු දෙන්න | வழங்கலுக்குப் பதிலளி |
| v3.go_pickup | Go to pickup | ලබාගැනීමට යන්න | எடுக்கச் செல் |
| v3.take | Take this mission | මෙම මෙහෙයුම ගන්න | இந்தப் பணியை எடு |
| v3.not_avail | This mission is not available to you right now. | මෙම මෙහෙයුම දැනට ඔබට ලබා ගත නොහැක. | இந்தப் பணி இப்போது உங்களுக்குக் கிடைக்கவில்லை. |
| v3.notfound | This mission is not available. | මෙම මෙහෙයුම ලබා ගත නොහැක. | இந்தப் பணி கிடைக்கவில்லை. |
| v4.r_now | Not available now | දැන් නිදහස් නැත | இப்போது முடியாது |
| v4.r_far | Too far for me | මට ඉතා දුරයි | எனக்கு மிகத் தொலைவு |
| v4.r_load | Can't carry this load | මෙම භාරය ගෙන යා නොහැක | இந்தச் சுமையைச் சுமக்க முடியாது |
| v4.timeout | Time ran out. The mission went to the next volunteer. No penalty. | කාලය අවසන්. මෙහෙයුම ඊළඟ ස්වේච්ඡා සේවකයාට ගියා. දඩුවමක් නැත. | நேரம் முடிந்தது. பணி அடுத்த தன்னார்வலருக்குச் சென்றது. அபராதம் இல்லை. |
| v4.accepted | Mission accepted. The pickup address is now shown. | මෙහෙයුම පිළිගත්තා. ලබාගන්නා ලිපිනය දැන් පෙන්වයි. | பணி ஏற்கப்பட்டது. எடுக்கும் முகவரி இப்போது காட்டப்படுகிறது. |
| v4.passed | Offer passed to the next volunteer. No penalty. | යෝජනාව ඊළඟ ස්වේච්ඡා සේවකයාට දුන්නා. දඩුවමක් නැත. | வழங்கல் அடுத்த தன்னார்வலருக்கு அனுப்பப்பட்டது. அபராதம் இல்லை. |
| v4.not_you | This mission was not offered to you. | මෙම මෙහෙයුම ඔබට පිරිනමා නැත. | இந்தப் பணி உங்களுக்கு வழங்கப்படவில்லை. |
| v4.you_accepted | You accepted this mission. | ඔබ මෙම මෙහෙයුම පිළිගත්තා. | நீங்கள் இந்தப் பணியை ஏற்றீர்கள். |
| v4.moved | This offer went to the next volunteer. No penalty: your points and streak stay the same. | මෙම යෝජනාව ඊළඟ ස්වේච්ඡා සේවකයාට ගියා. දඩුවමක් නැත: ඔබේ ලකුණු සහ අඛණ්ඩතාව එලෙසම පවතී. | இந்த வழங்கல் அடுத்த தன்னார்வலருக்குச் சென்றது. அபராதம் இல்லை: உங்கள் புள்ளிகளும் தொடர்ச்சியும் மாறாது. |
| v4.title_short | Mission offer | මෙහෙයුම් යෝජනාව | பணி வழங்கல் |
| v4.title | New mission offer | නව මෙහෙයුම් යෝජනාවක් | புதிய பணி வழங்கல் |
| v4.sub | {title} · {n} items | {title} · අයිතම {n} | {title} · {n} பொருட்கள் |
| v4.hot_suffix | , hot food | , උණුසුම් ආහාර | , சூடான உணவு |
| v4.reply_within | Reply within {time} · then we ask the next volunteer | {time} ඇතුළත පිළිතුරු දෙන්න · ඉන්පසු ඊළඟ කෙනාගෙන් අසමු | {time}-க்குள் பதிலளியுங்கள் · பின்னர் அடுத்தவரிடம் கேட்போம் |
| v4.details | See all details | සියලු විස්තර බලන්න | எல்லா விவரங்களையும் பார் |
| v4.why | Can't take it? Tell us why (optional) | ගත නොහැකිද? හේතුව කියන්න (අවශ්‍ය නම්) | எடுக்க முடியவில்லையா? காரணம் சொல்லுங்கள் (விருப்பம்) |
| v4.no_penalty | No penalty for saying no. Your points and streak stay the same. | එපා කීමට දඩුවමක් නැත. ඔබේ ලකුණු සහ අඛණ්ඩතාව එලෙසම පවතී. | மறுப்பதற்கு அபராதம் இல்லை. உங்கள் புள்ளிகளும் தொடர்ச்சியும் மாறாது. |
| v4.reason_picked | You picked a reason for saying no, so you can only decline. | ඔබ එපා කීමට හේතුවක් තෝරා ඇති නිසා ප්‍රතික්ෂේප කිරීමට පමණක් හැක. | மறுப்பதற்கான காரணத்தைத் தேர்ந்ததால் நீங்கள் மறுக்க மட்டுமே முடியும். |
| v4.clear | Changed your mind? Clear the reason | අදහස වෙනස් වුණාද? හේතුව ඉවත් කරන්න | மனம் மாறியதா? காரணத்தை நீக்குங்கள் |
| v4.clear_first | Clear the reason first to accept | පිළිගැනීමට පළමුව හේතුව ඉවත් කරන්න | ஏற்க முதலில் காரணத்தை நீக்குங்கள் |
| v4.decline | Decline | ප්‍රතික්ෂේප කරන්න | மறு |
| v4.accept | Accept | පිළිගන්න | ஏற்றுக்கொள் |
| v5.counted | {n} {food} counted | {food} {n} ගණන් කළා | {n} {food} எண்ணப்பட்டது |
| v5.hot60 | Hot food is 60 °C or more | උණුසුම් ආහාර 60 °C හෝ ඊට වැඩියි | சூடான உணவு 60 °C அல்லது அதற்கு மேல் |
| v5.bag_closed | In the insulated bag, lids closed | තාප පරිවාරක බෑගයේ, පියන් වසා | வெப்பக் காப்புப் பையில், மூடிகள் மூடப்பட்டு |
| v5.packed | Packed, nothing torn or leaking | ඇසුරුම් කළා, ඉරීම් හෝ කාන්දු නැත | பொதி செய்யப்பட்டது, கிழிவோ கசிவோ இல்லை |
| v5.title | Pickup | ලබාගැනීම | எடுத்தல் |
| v5.after_accept | The exact pickup address shows here only after you accept a mission. | නිවැරදි ලිපිනය පෙන්වන්නේ ඔබ මෙහෙයුමක් පිළිගත් පසු පමණි. | நீங்கள் ஒரு பணியை ஏற்ற பிறகே சரியான முகவரி இங்கே காட்டப்படும். |
| v5.picked | Picked up. Head to the kitchen. | රැගෙන ගියා. කුස්සියට යන්න. | எடுக்கப்பட்டது. சமையலகத்திற்குச் செல்லுங்கள். |
| v5.at | Pickup at {donor} | {donor} වෙතින් ලබාගැනීම | {donor}-இல் எடுத்தல் |
| v5.done | Picked up | රැගෙන ගියා | எடுக்கப்பட்டது |
| v5.on_way | Accepted · on your way | පිළිගත්තා · ඔබ එමින් | ஏற்கப்பட்டது · வழியில் |
| v5.call | phone call | දුරකථන ඇමතුම | தொலைபேசி அழைப்பு |
| v5.window | window {from} – {to} | කාලය {from} – {to} | நேரம் {from} – {to} |
| v5.before | Before you leave | පිටත් වීමට පෙර | புறப்படும் முன் |
| v5.all | All checked. | සියල්ල පරීක්ෂා කළා. | எல்லாம் சரிபார்க்கப்பட்டது. |
| v5.tick_all | Tick all {n} to continue. | ඉදිරියට යාමට {n}ම සලකුණු කරන්න. | தொடர எல்லா {n}-ஐயும் குறியுங்கள். |
| v5.go | Picked up, go to the kitchen | රැගෙන ගියා, කුස්සියට යන්න | எடுத்தேன், சமையலகத்திற்குச் செல் |
| v6.title | Handover | භාරදීම | ஒப்படைப்பு |
| v6.finish_first | Finish the pickup checklist first. | පළමුව ලබාගැනීමේ ලැයිස්තුව අවසන් කරන්න. | முதலில் எடுக்கும் சரிபார்ப்புப் பட்டியலை முடியுங்கள். |
| v6.at | Hand over at {kitchen} | {kitchen} හි භාර දෙන්න | {kitchen}-இல் ஒப்படையுங்கள் |
| v6.confirmed | Handover confirmed by the kitchen | කුස්සිය භාරදීම තහවුරු කළා | சமையலகம் ஒப்படைப்பை உறுதிப்படுத்தியது |
| v6.wait_receipt | Waiting for the kitchen's receipt check | කුස්සියේ ලැබීම පරීක්ෂාව එනතුරු | சமையலகத்தின் பெறுதல் சோதனைக்குக் காத்திருக்கிறது |
| v6.wait_accept | Waiting for the kitchen to accept the offer | කුස්සිය යෝජනාව පිළිගන්නා තුරු | சமையலகம் வழங்கலை ஏற்கக் காத்திருக்கிறது |
| v6.ask | Ask the kitchen for the 4-digit handover code | කුස්සියෙන් ඉලක්කම් 4ක භාරදීමේ කේතය ඉල්ලන්න | சமையலகத்திடம் 4 இலக்க ஒப்படைப்புக் குறியீட்டைக் கேளுங்கள் |
| v6.code | Handover code | භාරදීමේ කේතය | ஒப்படைப்புக் குறியீடு |
| v6.wrong | Wrong code. Ask the kitchen to read it again. | වැරදි කේතයකි. කුස්සියට නැවත කියවන්න කියන්න. | தவறான குறியீடு. சமையலகத்திடம் மீண்டும் படிக்கச் சொல்லுங்கள். |
| v6.shown | Shown on the kitchen's screen | කුස්සියේ තිරයේ පෙන්වයි | சமையலகத் திரையில் காட்டப்படும் |
| v6.confirm | Confirm handover | භාරදීම තහවුරු කරන්න | ஒப்படைப்பை உறுதிப்படுத்து |
| v6.your_done | You confirmed. Now the kitchen's turn. | ඔබ තහවුරු කළා. දැන් කුස්සියේ වාරයයි. | நீங்கள் உறுதிப்படுத்தினீர்கள். இப்போது சமையலகத்தின் முறை. |
| v6.kitchen_does | What the kitchen still does | කුස්සිය තව කළ යුතු දේ | சமையலகம் இன்னும் செய்ய வேண்டியவை |
| v6.k_accepts | {kitchen} accepts the offer | {kitchen} යෝජනාව පිළිගනී | {kitchen} வழங்கலை ஏற்கிறது |
| v6.counts | Kitchen counts the food (receipt check) | කුස්සිය ආහාර ගණන් කරයි (ලැබීම පරීක්ෂාව) | சமையலகம் உணவை எண்ணுகிறது (பெறுதல் சோதனை) |
| v6.done | Done | අවසන් | முடிந்தது |
| v6.waiting | Waiting | රැඳී ඇත | காத்திருக்கிறது |
| v6.next | Next | ඊළඟ | அடுத்து |
| v6.auto | This page updates by itself when the kitchen finishes, even in another tab. | කුස්සිය අවසන් කළ විට මෙම පිටුව ඉබේම යාවත්කාලීන වේ, වෙනත් ටැබයක වුවද. | சமையலகம் முடித்ததும் இந்தப் பக்கம் தானாகப் புதுப்பிக்கப்படும், வேறு தாவலிலும் கூட. |
| v6.open_receipt | Open the kitchen's receipt check (demo) | කුස්සියේ ලැබීම පරීක්ෂාව විවෘත කරන්න (ඩෙමෝ) | சமையலகத்தின் பெறுதல் சோதனையைத் திற (டெமோ) |
| v6.open_offer | Open the kitchen's offer (demo) | කුස්සියේ යෝජනාව විවෘත කරන්න (ඩෙමෝ) | சமையலகத்தின் வழங்கலைத் திற (டெமோ) |
| v6.only_hope | In this prototype only Hope Kitchen has a kitchen portal, so {kitchen}'s confirmation is not shown. Points come when they confirm. | මෙම මූලාකෘතියේ කුස්සි ද්වාරයක් ඇත්තේ Hope Kitchen ට පමණි, එබැවින් {kitchen} තහවුරු කිරීම පෙන්වන්නේ නැත. ඔවුන් තහවුරු කළ විට ලකුණු ලැබේ. | இந்த முன்மாதிரியில் Hope Kitchen-க்கு மட்டுமே சமையலகப் பகுதி உள்ளது, எனவே {kitchen} உறுதிப்படுத்தல் காட்டப்படாது. அவர்கள் உறுதிப்படுத்தியதும் புள்ளிகள் வரும். |
| v6.receipt_aria | Kitchen receipt check | කුස්සියේ ලැබීම පරීක්ෂාව | சமையலகப் பெறுதல் சோதனை |
| v6.checked | Kitchen checked the food | කුස්සිය ආහාර පරීක්ෂා කළා | சமையலகம் உணவைச் சரிபார்த்தது |
| v6.n_of | {a} / {n} accepted | {n}න් {a}ක් පිළිගත්තා | {n}-இல் {a} ஏற்கப்பட்டது |
| v6.rejected | {n} {food} rejected: {reason}. Not counted. | {food} {n}ක් ප්‍රතික්ෂේප කළා: {reason}. ගණන් නොකෙරේ. | {n} {food} நிராகரிக்கப்பட்டது: {reason}. எண்ணப்படாது. |
| v6.plus10 | +10 points added | ලකුණු +10ක් එක් කළා | +10 புள்ளிகள் சேர்க்கப்பட்டன |
| v6.nopoints | No points this time | මෙවර ලකුණු නැත | இம்முறை புள்ளிகள் இல்லை |
| v6.because | Because you and the kitchen both confirmed the handover. {n} items now count for the community mission. | ඔබ සහ කුස්සිය දෙදෙනාම භාරදීම තහවුරු කළ නිසා. දැන් අයිතම {n}ක් ප්‍රජා මෙහෙයුමට ගණන් වේ. | நீங்களும் சமையலகமும் ஒப்படைப்பை உறுதிப்படுத்தியதால். இப்போது {n} பொருட்கள் சமூக இலக்கில் எண்ணப்படுகின்றன. |
| v6.cap | You reached today's cap of 50. Thank you! | ඔබ අද සීමාව 50 කරා ළඟා වුණා. ස්තුතියි! | இன்றைய வரம்பு 50-ஐ அடைந்தீர்கள். நன்றி! |
| v7.sub_crew | {crew} crew · sample data | {crew} කණ්ඩායම · නියැදි දත්ත | {crew} குழு · மாதிரித் தரவு |
| v7.sample | sample data | නියැදි දත්ත | மாதிரித் தரவு |
| v7.points | points | ලකුණු | புள்ளிகள் |
| v7.wks | {n} wks | සති {n} | {n} வாரங்கள் |
| v7.slots | slots kept | රැකි වේලාවන් | கடைப்பிடித்த நேரங்கள் |
| v7.handovers | handovers | භාරදීම් | ஒப்படைப்புகள் |
| v7.rule_extra | Today: {n} / 50. Streak = weeks with every slot kept; giving a slot back 3+ hours early does not break it. | අද: {n} / 50. අඛණ්ඩතාව = සෑම වේලාවක්ම රැකි සති; පැය 3කට පෙර වේලාවක් ආපසු දීම එය බිඳ නොදමයි. | இன்று: {n} / 50. தொடர்ச்சி = ஒவ்வொரு நேரத்தையும் கடைப்பிடித்த வாரங்கள்; 3+ மணி நேரம் முன்பே நேரத்தைத் திருப்பித் தருவது அதை உடைக்காது. |
| v7.badges | Badges | ලාංඡන | பதக்கங்கள் |
| v7.earned | Earned | ලැබුණා | பெற்றது |
| v7.crew_slots | Crew: slots kept this month | කණ්ඩායම: මේ මාසයේ රැකි වේලාවන් | குழு: இந்த மாதம் கடைப்பிடித்த நேரங்கள் |
| v7.never_speed | Counts slots kept, never speed or distance. | ගණන් කරන්නේ රැකි වේලාවන්, කිසිවිටෙක වේගය හෝ දුර නොවේ. | கடைப்பிடித்த நேரங்களை மட்டுமே எண்ணும், வேகம் அல்லது தூரம் அல்ல. |
| v7.leaderboard | Crew leaderboard | කණ්ඩායම් ලකුණු පුවරුව | குழு தரவரிசை |
| v8.sub | Teams only. Ranked by % of slots kept this month, never by speed, distance or amount. | කණ්ඩායම් පමණි. මේ මාසයේ රැකි වේලාවන්ගේ % අනුව, කිසිවිටෙක වේගය, දුර හෝ ප්‍රමාණය අනුව නොවේ. | குழுக்கள் மட்டும். இந்த மாதம் கடைப்பிடித்த நேரங்களின் % அடிப்படையில், வேகம், தூரம் அல்லது அளவு அல்ல. |
| v8.show | Show {crew} here | {crew} මෙහි පෙන්වන්න | {crew}-ஐ இங்கே காட்டு |
| v8.optin | Opt-in. Your crew decides together. | කැමැත්තෙන් පමණි. ඔබේ කණ්ඩායම එකට තීරණය කරයි. | விருப்பத்தின் பேரில். உங்கள் குழு ஒன்றாக முடிவு செய்யும். |
| v8.yours | Your crew | ඔබේ කණ්ඩායම | உங்கள் குழு |
| v8.not_shown | Your crew is not shown. Tick the box above to join. | ඔබේ කණ්ඩායම පෙන්වන්නේ නැත. එක් වීමට ඉහත කොටුව සලකුණු කරන්න. | உங்கள் குழு காட்டப்படவில்லை. சேர மேலே உள்ள பெட்டியைக் குறியுங்கள். |
| v8.note | Crews that have not opted in are not shown. Sample data. | කැමැත්ත නොදුන් කණ්ඩායම් පෙන්වන්නේ නැත. නියැදි දත්ත. | விருப்பம் தெரிவிக்காத குழுக்கள் காட்டப்படாது. மாதிரித் தரவு. |
| g1.title | Community missions | ප්‍රජා මෙහෙයුම් | சமூக இலக்குகள் |
| g1.mission | {target} confirmed food items in {area} this month | මේ මාසයේ {area} හි තහවුරු කළ ආහාර අයිතම {target} | இந்த மாதம் {area}-இல் உறுதிப்படுத்திய {target} உணவுப் பொருட்கள் |
| g1.progress | {n} / {target} food items confirmed | ආහාර අයිතම {target}න් {n}ක් තහවුරුයි | {target}-இல் {n} உணவுப் பொருட்கள் உறுதி |
| g1.counts | Counts only food the kitchen accepted at the receipt check. | ගණන් කරන්නේ ලැබීම පරීක්ෂාවේදී කුස්සිය පිළිගත් ආහාර පමණි. | பெறுதல் சோதனையில் சமையலகம் ஏற்ற உணவை மட்டுமே எண்ணும். |
| g1.milestones | Milestones | සන්ධිස්ථාන | மைல்கற்கள் |
| g1.ms | {n} items | අයිතම {n} | {n} பொருட்கள் |
| g1.reached | Reached | ළඟා වුණා | அடைந்தது |
| g1.goal | Goal | ඉලක්කය | இலக்கு |
| g1.tonight | Tonight | අද රෑ | இன்றிரவு |
| g1.tonight_line | +{n} items confirmed at {kitchen} from {donor}. | {donor} වෙතින් {kitchen} හි අයිතම +{n}ක් තහවුරුයි. | {donor}-இலிருந்து {kitchen}-இல் +{n} பொருட்கள் உறுதி. |
| g1.nothing | Nothing confirmed yet tonight. | අද රෑ තවම කිසිවක් තහවුරු නැත. | இன்றிரவு இதுவரை எதுவும் உறுதியாகவில்லை. |
| g1.pending | On the way to a kitchen (counted once the kitchen checks it) | කුස්සියකට යමින් (කුස්සිය පරීක්ෂා කළ පසු ගණන් වේ) | சமையலகத்திற்குச் செல்லும் வழியில் (சமையலகம் சரிபார்த்ததும் எண்ணப்படும்) |
| g1.rejected | Turned away by the kitchen (never counted) | කුස්සිය ප්‍රතික්ෂේප කළ (කිසිවිටෙක ගණන් නොවේ) | சமையலகம் நிராகரித்தது (எப்போதும் எண்ணப்படாது) |
| g1.shared | Shared screen: also linked from the donor and kitchen pages. Sample data. | පොදු තිරය: පරිත්‍යාගශීලී සහ කුස්සි පිටුවලින්ද සම්බන්ධයි. නියැදි දත්ත. | பகிரப்பட்ட திரை: நன்கொடையாளர் மற்றும் சமையலகப் பக்கங்களிலிருந்தும் இணைக்கப்பட்டுள்ளது. மாதிரித் தரவு. |
| c.english_only | The coordinator console is in English, for trained staff. Donor, volunteer, kitchen and recipient screens switch language. | සම්බන්ධීකාරක පුවරුව පුහුණු කාර්ය මණ්ඩලය සඳහා ඉංග්‍රීසියෙන් පමණි. පරිත්‍යාගශීලී, ස්වේච්ඡා සේවක, කුස්සි සහ ලබන්නා තිර භාෂාව මාරු කරයි. | ஒருங்கிணைப்பாளர் பலகை பயிற்சி பெற்ற ஊழியர்களுக்காக ஆங்கிலத்தில் மட்டும். நன்கொடையாளர், தன்னார்வலர், சமையலகம், பெறுநர் திரைகள் மொழியை மாற்றும். |
