// @ts-nocheck
import LCHelper from "./taptap/lc-helper";
import TapTapHelper from "./taptap/tap-tap-helper";

export default new class getQRcode {
    /**
     * @param {boolean} [useGlobal]
     */
    async getRequest(useGlobal = false) {
        return await TapTapHelper.requestLoginQrCode(undefined, useGlobal)
    }

    /**
     * @param {import('./taptap/complete-qr-code-data').PartialQRCodeData} request
     * @param {boolean} [useGlobal]
     * @returns authorization_pending authorization_waiting
     */
    async checkQRCodeResult(request, useGlobal = false) {
        return await TapTapHelper.checkQRCodeResult(request, useGlobal)
    }

    /**
     * @param {{data: import('./taptap/tap-tap-helper').TapTapTokenData}} result
     * @param {boolean} [useGlobal]
     */
    async getSessionToken(result, useGlobal = false) {
        let profile = await TapTapHelper.getProfile(result.data, useGlobal)
        return (await LCHelper.loginAndGetToken({ ...profile.data, ...result.data }, useGlobal)).sessionToken
    }
}()


// let Partial = await TapTapHelper.requestLoginQrCode()
// console.info(Partial)

// await QRCode.toFile('qrcode.png', Partial.data.qrcode_url, { scale: 10 })

// // console.info(qrcode.create(Partial.data.qrcode_url) )

// let result = await TapTapHelper.checkQRCodeResult(new CompleteQRCodeData(Partial))

// while (!result.success) {
//     await common.sleep(1000)
//     result = await TapTapHelper.checkQRCodeResult(new CompleteQRCodeData(Partial))
//     console.info(1)
// }

// console.info(result)

// let result = {
//     kid: '',
//     access_token: '',
//     token_type: '',
//     mac_key: '',
//     mac_algorithm: '',
//     scope: ''
// }

// let profile = await TapTapHelper.getProfile(result.data)
// let profile = await TapTapHelper.getProfile(result)
// console.info(profile)


// let sessionToken = await LCHelper.loginAndGetToken({ ...profile.data, ...result })
// console.info(sessionToken)
