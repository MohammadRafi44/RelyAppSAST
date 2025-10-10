import * as Keychain from 'react-native-keychain';

const SERVICE_NAME = 'AGFS_EmployeeApp';
const TOKEN_KEYS = {
  ACCESS_TOKEN: 'access_token',
  TOKEN_TYPE: 'token_type',
  EXPIRES_AT: 'expires_at',
  REFRESH_TOKEN: 'refresh_token',
};

export interface TokenData {
  AccessToken: string;
  TokenType: string;
  ExpiresAt: number;
  RefreshToken: string;
}

export const storeTokens = async (tokenData: TokenData): Promise<void> => {
  try {
    // Store each token securely in keychain
    await Promise.all([
      Keychain.setInternetCredentials(
        `${SERVICE_NAME}_${TOKEN_KEYS.ACCESS_TOKEN}`,
        TOKEN_KEYS.ACCESS_TOKEN,
        tokenData.AccessToken
      ),
      Keychain.setInternetCredentials(
        `${SERVICE_NAME}_${TOKEN_KEYS.TOKEN_TYPE}`,
        TOKEN_KEYS.TOKEN_TYPE,
        tokenData.TokenType
      ),
      Keychain.setInternetCredentials(
        `${SERVICE_NAME}_${TOKEN_KEYS.EXPIRES_AT}`,
        TOKEN_KEYS.EXPIRES_AT,
        tokenData.ExpiresAt.toString()
      ),
      Keychain.setInternetCredentials(
        `${SERVICE_NAME}_${TOKEN_KEYS.REFRESH_TOKEN}`,
        TOKEN_KEYS.REFRESH_TOKEN,
        tokenData.RefreshToken
      ),
    ]);
    console.log('[Token Storage] Tokens stored securely in keychain');
  } catch (error) {
    console.error('[Token Storage] Error storing tokens:', error);
    throw error;
  }
};

export const getTokens = async (): Promise<TokenData | null> => {
  try {
    const [accessTokenResult, tokenTypeResult, expiresAtResult, refreshTokenResult] = await Promise.all([
      Keychain.getInternetCredentials(`${SERVICE_NAME}_${TOKEN_KEYS.ACCESS_TOKEN}`),
      Keychain.getInternetCredentials(`${SERVICE_NAME}_${TOKEN_KEYS.TOKEN_TYPE}`),
      Keychain.getInternetCredentials(`${SERVICE_NAME}_${TOKEN_KEYS.EXPIRES_AT}`),
      Keychain.getInternetCredentials(`${SERVICE_NAME}_${TOKEN_KEYS.REFRESH_TOKEN}`),
    ]);

    if (
      accessTokenResult && accessTokenResult.password &&
      tokenTypeResult && tokenTypeResult.password &&
      expiresAtResult && expiresAtResult.password &&
      refreshTokenResult && refreshTokenResult.password
    ) {
      return {
        AccessToken: accessTokenResult.password,
        TokenType: tokenTypeResult.password,
        ExpiresAt: parseInt(expiresAtResult.password, 10),
        RefreshToken: refreshTokenResult.password,
      };
    }

    return null;
  } catch (error) {
    console.error('[Token Storage] Error retrieving tokens:', error);
    return null;
  }
};

export const clearTokens = async (): Promise<void> => {
  try {
    await Promise.all([
      Keychain.resetInternetCredentials({
        service: `${SERVICE_NAME}_${TOKEN_KEYS.ACCESS_TOKEN}`
      }),
      Keychain.resetInternetCredentials({
        service: `${SERVICE_NAME}_${TOKEN_KEYS.TOKEN_TYPE}`
      }),
      Keychain.resetInternetCredentials({
        service: `${SERVICE_NAME}_${TOKEN_KEYS.EXPIRES_AT}`
      }),
      Keychain.resetInternetCredentials({
        service: `${SERVICE_NAME}_${TOKEN_KEYS.REFRESH_TOKEN}`
      }),
    ]);
    console.log('[Token Storage] Tokens cleared from keychain');
  } catch (error) {
    console.error('[Token Storage] Error clearing tokens:', error);
    throw error;
  }
};
