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
