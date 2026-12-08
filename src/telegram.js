export const tg = window.Telegram?.WebApp;

export function initTelegram() {
  if (!tg) {
      console.warn('Telegram WebApp SDK не загружен (открыто вне Telegram)');
          return null;
            }
              tg.ready();
                tg.expand();
                  tg.setHeaderColor('#1a1a2e');
                    tg.setBackgroundColor('#1a1a2e');
                      return tg;
                      }

                      export function hapticTap() {
                        tg?.HapticFeedback?.impactOccurred('light');
                        }

                        export function hapticMerge() {
                          tg?.HapticFeedback?.notificationOccurred('success');
                          }