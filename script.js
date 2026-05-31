function generateReport(){

    const btn = document.getElementById('generateBtn');

    btn.disabled = true;

    btn.innerHTML =  '<i class="fa-solid fa-spinner fa-spin"></i> Generating Report...';


    const customer =
    document.getElementById('customer').value;

    const address =
    document.getElementById('address').value;

    const phone =
    document.getElementById('phone').value;

    const location =
    document.getElementById('location').value;

    const date =
    document.getElementById('date').value;

    const ph =
    parseFloat(document.getElementById('ph').value) || 0;

    const tds =
    parseFloat(document.getElementById('tds').value) || 0;

    const iron =
    parseFloat(document.getElementById('iron').value) || 0;

    const colour =
    parseFloat(document.getElementById('colour').value) || 0;

    const turbidity =
    parseFloat(document.getElementById('turbidity').value) || 0;

    const hardness =
    parseFloat(document.getElementById('hardness').value) || 0;

    /* REPORT NUMBER */

    document.getElementById('reportNumber').innerText =
    'CMW-' + Math.floor(Math.random()*100000);

    /* BASIC DETAILS */

    document.getElementById('r_customer').innerText =
    customer;

    document.getElementById('r_address').innerText =
    address;

    document.getElementById('r_phone').innerText =
    phone;

    document.getElementById('r_location').innerText =
    location;

    document.getElementById('r_date').innerText =
    date;

    document.getElementById('r_ph').innerText =
    ph;

    document.getElementById('r_tds').innerText =
    tds;

    document.getElementById('r_iron').innerText =
    iron;

    document.getElementById('r_colour').innerText =
    colour;

    document.getElementById('r_turbidity').innerText =
    turbidity;


    document.getElementById('r_hardness').innerText =
    hardness;


    document.getElementById('reportNumber').innerText =
    'WTL-' + Math.floor(Math.random()*100000);

    /* STATUS */

    

    /* STATUS */

    const phStatus = document.getElementById('ph_status');
    const tdsStatus = document.getElementById('tds_status');
    const ironStatus = document.getElementById('iron_status');
    const colourStatus = document.getElementById('colour_status');
    const turbidityStatus = document.getElementById('turbidity_status');
    const hardnessStatus = document.getElementById('hardness_status');

    /* pH */

    if(ph >= 6.5 && ph <= 8.5){
        phStatus.innerText = 'Good';
        phStatus.style.color = '#00b894';
    }
    else{
        phStatus.innerText = 'Critical';
        phStatus.style.color = '#e53935';
    }

    /* TDS */

    if(tds <= 500){
        tdsStatus.innerText = 'Good';
        tdsStatus.style.color = '#00b894';
    }
    else{
        tdsStatus.innerText = 'High';
        tdsStatus.style.color = '#e53935';
    }

    /* Iron */

    if(iron <= 0.3){
        ironStatus.innerText = 'Good';
        ironStatus.style.color = '#00b894';
    }
    else{
        ironStatus.innerText = 'High';
        ironStatus.style.color = '#e53935';
    }

    /* Colour */

    if(colour <= 5){
        colourStatus.innerText = 'Good';
        colourStatus.style.color = '#00b894';
    }
    else{
        colourStatus.innerText = 'High';
        colourStatus.style.color = '#e53935';
    }

    /* Turbidity */

    if(turbidity <= 1){
        turbidityStatus.innerText = 'Good';
        turbidityStatus.style.color = '#00b894';
    }
    else{
        turbidityStatus.innerText = 'High';
        turbidityStatus.style.color = '#e53935';
    }

    /* Hardness */

    if(hardness <= 200){
        hardnessStatus.innerText = 'Good';
        hardnessStatus.style.color = '#00b894';
    }
    else if(hardness <= 600){
        hardnessStatus.innerText = 'Acceptable';
        hardnessStatus.style.color = '#ff9800';
    }
    else{
        hardnessStatus.innerText = 'High';
        hardnessStatus.style.color = '#e53935';
    }

        /* SCORE */

        let score = 100;

        if(ph < 6.5 || ph > 8.5){
            score -= 20;
        }

        if(tds > 500){
            score -= 20;
        }

        if(iron > 0.3){
            score -= 20;
        }

        if(colour > 5){
            score -= 20;
        }

        if(turbidity > 1){
            score -= 20;
        }

        if(hardness > 200 && hardness <= 600){
        score -= 10;
        }

        if(hardness > 600){
            score -= 20;
        }

        let grade = 'A+';
        let status = 'Excellent Water Quality';
        let risk = 'Low Contamination Risk';

        let aiSummary =
        'Water sample demonstrates excellent quality and complies with drinking water standards.';

        if(score < 90){

            grade = 'B';

            status = 'Good Water Quality';

            risk = 'Minor Quality Variation';

            aiSummary =
            'Water sample is acceptable with slight variation in parameters.';
        }

        if(score < 70){

            grade = 'C';

            status = 'Moderate Water Quality';

            risk = 'Moderate Contamination Risk';

            aiSummary =
            'Water treatment or filtration is recommended before consumption.';
        }

        if(score < 50){

            grade = 'D';

            status = 'Unsafe Water Quality';

            risk = 'High Contamination Risk';

            aiSummary =
            'Water sample exceeds acceptable limits and is unsafe for direct consumption.';
        }

        /* ADD THIS INSIDE generateReport()
    AFTER grade/status CALCULATION */

    /* DEFAULT COLORS */

        let gradeBg = 'linear-gradient(135deg,#00b894,#00d68f)';
        let resultBg = '#e7fff1';
        let resultColor = '#00854d';
        let statusBg = '#dfffea';
        let statusColor = '#00994d';

        document.getElementById('progressRing')
        .style.stroke = '#00b894';

    /* GRADE B */

    if(grade === 'B'){

        gradeBg =
        'linear-gradient(135deg,#34b233,#66cc55)';

        resultBg = '#eefbea';
        resultColor = '#2f8f2f';

        statusBg = '#eefbea';
        statusColor = '#2f8f2f';

        document.getElementById('progressRing')
        .style.stroke = '#34b233';
    }

    /* GRADE C */

    if(grade === 'C'){

        gradeBg =
        'linear-gradient(135deg,#ff9800,#ffb74d)';

        resultBg = '#fff4dd';
        resultColor = '#d98200';

        statusBg = '#fff4dd';
        statusColor = '#d98200';

        document.getElementById('progressRing')
        .style.stroke = '#ff9800';
    }

    /* GRADE D */

    if(grade === 'D'){

        gradeBg =
        'linear-gradient(135deg,#e53935,#ff6b6b)';

        resultBg = '#ffe5e5';
        resultColor = '#d32f2f';

        statusBg = '#ffe5e5';
        statusColor = '#d32f2f';
        document.getElementById('progressRing')
        .style.stroke = '#e53935';
    }

    /* APPLY COLORS */

    document.querySelector('.score-card').style.background =
    gradeBg;

    document.getElementById('resultBox').style.background =
    resultBg;

    document.getElementById('resultBox').style.color =
    resultColor;

    document.getElementById('potabilityStatus').style.background =
    statusBg;

    document.getElementById('potabilityStatus').style.color =
    statusColor;

    /* UPDATE UI */

    document.getElementById('waterScore').innerText =
    score;

    document.getElementById('wqiValue').innerText =
    score;

    document.getElementById('qualityGrade').innerText =
    grade;

    document.getElementById('gradeText').innerText =
    status;

    document.getElementById('resultBox').innerText =
    'Result Status : ' + status;

    document.getElementById('potabilityStatus').innerText =
    status.toUpperCase();

    let hardnessRemark = '';

    if(hardness <= 75){
        hardnessRemark = 'Soft Water';
    }
    else if(hardness <= 150){
        hardnessRemark = 'Moderately Hard';
    }
    else if(hardness <= 300){
        hardnessRemark = 'Hard Water';
    }
    else{
        hardnessRemark = 'Very Hard Water';
    }

    document.getElementById('riskText').innerText =
    risk + ' | ' + hardnessRemark;

    if(hardness > 200){
    aiSummary +=
    ' Water hardness is above the desirable limit and may cause scaling in plumbing systems.';
    }

    document.getElementById('aiSummary').innerText =
    aiSummary;

    /* RING */

    const circumference = 440;

    const offset =
    circumference - (score / 100) * circumference;

    document.getElementById('progressRing')
    .style.strokeDashoffset = offset;

    /* BARS */

    document.getElementById('tdsBar').style.width =
    Math.min((tds / 500) * 100,100) + '%';

    document.getElementById('ironBar').style.width =
    Math.min((iron / 1) * 100,100) + '%';

    document.getElementById('turbidityBar').style.width =
    Math.min((turbidity / 5) * 100,100) + '%';

    document.getElementById('hardnessBar').style.width =
    Math.min((hardness / 600) * 100,100) + '%';

    /* RISK */

    let riskWidth = '20%';

    if(hardness > 200){
        riskWidth = '40%';
    }

    if(score < 70){
        riskWidth = '60%';
    }

    if(score < 50){
        riskWidth = '95%';
    }

    document.getElementById('riskFill').style.width =
    riskWidth;

//  Report Number Gernerate

    const cust = document.getElementById('customer')
    .value
    .trim()
    .substring(0,3)
    .toUpperCase();

    const strdate =
    new Date()
    .toISOString()
    .slice(0,10)
    .replaceAll('-','');

    const reportNo =
    `CMW-${cust}-${strdate}`;

    document.getElementById('reportNumber').innerText = reportNo;

    // button enable

    btn.disabled = false;

    btn.innerHTML =
    '<i class="fa-solid fa-gears"></i> Generate Report';


}


async function downloadPDF(){

    const btn =
    document.getElementById('downloadBtn');

    btn.disabled = true;
    btn.innerHTML =
    '<i class="fa-solid fa-spinner fa-spin"></i> Generating PDF...';

    try{

        const customer =
        document.getElementById('customer').value ||
        'water_report';

        const { jsPDF } = window.jspdf;

        const pdf =
        new jsPDF('p','mm','a4');

        // PAGE 1

        const canvas1 =
        await html2canvas(
            document.getElementById('page1'),
            {
                scale:2,
                useCORS:true,
                backgroundColor:'#ffffff'
            }
        );

        const img1 =
        canvas1.toDataURL('image/jpeg',1.0);

        const page1Height =
        (canvas1.height * 210) /
        canvas1.width;

        pdf.addImage(
            img1,
            'JPEG',
            0,
            0,
            210,
            page1Height
        );

        // PAGE 2

        pdf.addPage();

        const canvas2 =
        await html2canvas(
            document.getElementById('page2'),
            {
                scale:2,
                useCORS:true,
                backgroundColor:'#ffffff'
            }
        );

        const img2 =
        canvas2.toDataURL('image/jpeg',1.0);

        const page2Height =
        (canvas2.height * 210) /
        canvas2.width;

        pdf.addImage(
            img2,
            'JPEG',
            0,
            0,
            210,
            page2Height
        );

        pdf.save(customer + '_water_report.pdf');

    }catch(error){

        console.error(error);
        alert('PDF generation failed.');

    }finally{

        btn.disabled = false;
        btn.innerHTML =
        '<i class="fa-solid fa-file-pdf"></i> Download PDF Report';

    }
}