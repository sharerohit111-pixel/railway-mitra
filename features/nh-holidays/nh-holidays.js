/* Railway Mitra — NWR 2027 holiday lists transcribed from the uploaded 4-page circular. */
(function () {
  "use strict";
  const holidayLists = {
    gazetted: {
      title: "राजपत्रित अवकाश (Gazetted / Public Holidays) – 16",
      items: [
        ["मकर संक्रांति (Makar Sankranti)", "14.01.2027", "गुरुवार (Thursday)"],
        ["गुरु गोबिंद सिंह जयंती / पोंगल (Guru Gobind Singh Jayanti / Pongal)", "15.01.2027", "शुक्रवार (Friday)"],
        ["गणतंत्र दिवस (Republic Day)", "26.01.2027", "मंगलवार (Tuesday)"],
        ["ईदुलफितर (चाँद से) (Id-ul-Fitr)", "10.03.2027", "बुधवार (Wednesday)"],
        ["होली (धुलण्डी) (Holi)", "23.03.2027", "मंगलवार (Tuesday)"],
        ["गुड फ्राइडे (Good Friday)", "26.03.2027", "शुक्रवार (Friday)"],
        ["राम नवमी (Ram Navami)", "15.04.2027", "गुरुवार (Thursday)"],
        ["महावीर जयंती (Mahavir Jayanti)", "19.04.2027", "सोमवार (Monday)"],
        ["ईद-उल-जुहा (बकरीद) (Id-ul-Zuha)", "17.05.2027", "सोमवार (Monday)"],
        ["बुद्ध पूर्णिमा (Buddha Purnima)", "20.05.2027", "गुरुवार (Thursday)"],
        ["स्वतंत्रता दिवस (Independence Day)", "15.08.2027", "रविवार (Sunday)"],
        ["रक्षाबंधन (Raksha Bandhan)", "17.08.2027", "मंगलवार (Tuesday)"],
        ["जन्माष्टमी (Janmashtami)", "25.08.2027", "बुधवार (Wednesday)"],
        ["महात्मा गांधी जयंती (Mahatma Gandhi Jayanti)", "02.10.2027", "शनिवार (Saturday)"],
        ["नरक चतुर्दशी (Narak Chaturdashi)", "28.10.2027", "गुरुवार (Thursday)"],
        ["दीपावली (Diwali)", "29.10.2027", "शुक्रवार (Friday)"]
      ]
    },
    paid: {
      title: "राष्ट्रीय राजपत्रित अवकाश (Paid National Holidays) – 12",
      items: [
        ["गणतंत्र दिवस (Republic Day)", "26.01.2027", "मंगलवार (Tuesday)"],
        ["होली (धुलण्डी) (Holi)", "23.03.2027", "मंगलवार (Tuesday)"],
        ["राम नवमी (Ram Navami)", "15.04.2027", "गुरुवार (Thursday)"],
        ["ईद-उल-जुहा (बकरीद) (Id-ul-Zuha)", "17.05.2027", "सोमवार (Monday)"],
        ["बुद्ध पूर्णिमा (Buddha Purnima)", "20.05.2027", "गुरुवार (Thursday)"],
        ["स्वतंत्रता दिवस (Independence Day)", "15.08.2027", "रविवार (Sunday)"],
        ["रक्षाबंधन (Raksha Bandhan)", "17.08.2027", "मंगलवार (Tuesday)"],
        ["महात्मा गांधी जयंती (Mahatma Gandhi Jayanti)", "02.10.2027", "शनिवार (Saturday)"],
        ["दीपावली (Diwali)", "29.10.2027", "शुक्रवार (Friday)"],
        ["गोवर्धन पूजा (Govardhan Puja)", "30.10.2027", "शनिवार (Saturday)"],
        ["गुरु नानक जयंती (Guru Nanak Jayanti)", "14.11.2027", "रविवार (Sunday)"],
        ["क्रिसमस डे (Christmas Day)", "25.12.2027", "शनिवार (Saturday)"]
      ]
    },
    restricted: {
      title: "प्रतिबंधित (वैकल्पिक) अवकाश (Restricted Holidays) – 32",
      items: [
        ["नव वर्ष दिवस (New Year’s Day)", "01.01.2027", "शुक्रवार (Friday)"],
        ["श्रीपंचमी / बसंत पंचमी (Vasant Panchami)", "11.02.2027", "गुरुवार (Thursday)"],
        ["शिवाजी जयंती (Shivaji Jayanti)", "19.02.2027", "शुक्रवार (Friday)"],
        ["गुरु रविदास जयंती (Guru Ravidas Jayanti)", "20.02.2027", "शनिवार (Saturday)"],
        ["स्वामी दयानंद सरस्वती जयंती", "02.03.2027", "मंगलवार (Tuesday)"],
        ["जमात-उल-विदा (Jamat-ul-Vida)", "05.03.2027", "शुक्रवार (Friday)"],
        ["महाशिवरात्रि (Maha Shivratri)", "06.03.2027", "शनिवार (Saturday)"],
        ["होलिका दहन / डोल यात्रा (Holika Dahan / Dol Yatra)", "22.03.2027", "सोमवार (Monday)"],
        ["ईस्टर संडे (Easter Sunday)", "28.03.2027", "रविवार (Sunday)"],
        ["चैत्र शुक्लादी / गुड़ी पड़वा / उगादी / चेतीचांद / प्रथम नवरात्र", "07.04.2027", "बुधवार (Wednesday)"],
        ["बैसाखी / विषु / मेषादी (तमिल नववर्ष)", "14.04.2027", "बुधवार (Wednesday)"],
        ["बैसाखी (बंगला) / बोहाग बिहू (असम)", "15.04.2027", "गुरुवार (Thursday)"],
        ["गुरु रविन्द्रनाथ टैगोर जयंती", "09.05.2027", "रविवार (Sunday)"],
        ["मोहर्रम (Muharram)", "16.06.2027", "बुधवार (Wednesday)"],
        ["रथ यात्रा (Rath Yatra)", "05.07.2027", "सोमवार (Monday)"],
        ["मिलाद-उन-नबी / पारसी नव-वर्ष / महरम", "15.08.2026", "रविवार (Sunday)"],
        ["गणेश चतुर्थी / विनायक चतुर्थी", "04.09.2027", "शनिवार (Saturday)"],
        ["ओणम और श्रीकृष्ण जन्माष्टमी", "12.09.2027", "रविवार (Sunday)"],
        ["दशहरा (सप्तमी)", "06.10.2027", "बुधवार (Wednesday)"],
        ["दशहरा (महाअष्टमी)", "07.10.2027", "गुरुवार (Thursday)"],
        ["दशहरा (महानवमी)", "08.10.2027", "शुक्रवार (Friday)"],
        ["दशहरा (विजय दशमी)", "09.10.2027", "शनिवार (Saturday)"],
        ["महर्षि वाल्मीकि जयंती", "15.10.2027", "शुक्रवार (Friday)"],
        ["करक चतुर्थी (करवा चौथ)", "18.10.2027", "सोमवार (Monday)"],
        ["गोवर्धन पूजा (Govardhan Puja)", "30.10.2027", "शनिवार (Saturday)"],
        ["भाई दूज (Bhai Dooj)", "31.10.2027", "रविवार (Sunday)"],
        ["प्रतिहार षष्ठी अथवा सूर्य षष्ठी (छठ पूजा)", "04.11.2027", "गुरुवार (Thursday)"],
        ["गुरु नानक जयंती (Guru Nanak Jayanti)", "14.11.2027", "रविवार (Sunday)"],
        ["गुरु तेग बहादुर शहीद दिवस", "24.11.2027", "बुधवार (Wednesday)"],
        ["हजरत अली जयंती", "12.12.2027", "रविवार (Sunday)"],
        ["क्रिसमस की पूर्व संध्या / मेगा बिहू", "24.12.2027", "शुक्रवार (Friday)"],
        ["क्रिसमस डे (Christmas Day)", "25.12.2027", "शनिवार (Saturday)"]
      ]
    }
  };

  function init() {
    const body = document.getElementById("nhTableBody");
    const title = document.getElementById("tableTitle");
    const status = document.getElementById("yearStatus");
    const search = document.getElementById("searchInput");
    const count = document.getElementById("resultCount");
    const tabs = Array.from(document.querySelectorAll(".rm-nh-tab"));
    if (!body || !title || !search || !tabs.length) return;
    let category = "gazetted";

    function render() {
      const list = holidayLists[category];
      const q = search.value.toLocaleLowerCase().trim();
      const filtered = list.items.filter(row => row.join(" ").toLocaleLowerCase().includes(q));
      title.textContent = list.title;
      status.textContent = "Reference: Jaipur Board";
      body.replaceChildren();
      if (!filtered.length) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 4;
        td.className = "rm-nh-empty";
        td.textContent = "कोई परिणाम नहीं मिला।";
        tr.appendChild(td);
        body.appendChild(tr);
      } else {
        filtered.forEach((item) => {
          const tr = document.createElement("tr");
          [String(list.items.indexOf(item) + 1), ...item].forEach((value, index) => {
            const td = document.createElement("td");
            if (index === 0 || index === 1) {
              const strong = document.createElement("strong");
              strong.textContent = value;
              td.appendChild(strong);
            } else td.textContent = value;
            tr.appendChild(td);
          });
          body.appendChild(tr);
        });
      }
      if (count) count.textContent = filtered.length + " / " + list.items.length + " अवकाश दिखाए जा रहे हैं";
    }

    tabs.forEach(button => button.addEventListener("click", () => {
      category = button.dataset.category;
      tabs.forEach(tab => {
        const active = tab === button;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-pressed", active ? "true" : "false");
      });
      render();
    }));
    search.addEventListener("input", render);
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();