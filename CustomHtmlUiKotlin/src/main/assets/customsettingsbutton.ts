import { ToggleButton, ToggleButtonConfig } from './togglebutton';
import { PlayerAPI } from 'bitmovin-player';
import { UIInstanceManager } from '../uimanager';

declare const window: any;

/**
 * Opens the app's own settings screen instead of the web UI settings panel, so
 * that playback settings live next to the rest of the app's preferences.
 */
export class CustomSettingsButton extends ToggleButton<ToggleButtonConfig> {
  constructor(config: ToggleButtonConfig = {}) {
    super(config);

    const defaultConfig: ToggleButtonConfig = {
      cssClass: 'ui-customsettingstogglebutton',
      text: 'settings',
    };

    this.config = this.mergeConfig(config, defaultConfig, this.config);
  }

  configure(player: PlayerAPI, uimanager: UIInstanceManager): void {
    super.configure(player, uimanager);

    this.onClick.subscribe(() => {
      // The native side answers with the sheet state so the button can stay in
      // sync with a sheet the user dismisses with the back gesture.
      const state = window.bitmovin.customMessageHandler.sendSynchronous('openSettings');

      if (state === 'open') {
        this.on();
      } else {
        this.off();
      }
    });
  }
}
