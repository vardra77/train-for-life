import { getCache } from '@/src/api/profile';
import { queryDocs } from '@/src/api/store';

var firestoreName = "Classes";
var codeMin = 7;

const getClassInfo = async (code) => {
    try {
        const classes = queryDocs(
            firestoreName,
            "JoinCode",
            code
        );
        console.log(classes);
    } catch(e) {

    }
}

export async function join(
    code
) {
    if (code.length < codeMin) {
        alert("Please enter a valid join code!");
        return;
    }

    const profile = getCache();
    getClassInfo(code);
   
}
