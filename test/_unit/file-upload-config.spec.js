'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { allowedMimeTypes } = require('../../assets/js/file-upload-config');

describe('File upload config', () => {
  it('keeps file-vault FILE_EXTENSION_WHITELIST in sync with allowedMimeTypes', () => {
    const deployment = fs.readFileSync(
      path.join(__dirname, '../../kube/file-vault/file-vault-deployment.yml'),
      'utf8'
    );
    const match = deployment.match(/name: FILE_EXTENSION_WHITELIST\s+value: "([^"]*)"/);
    expect(match, 'FILE_EXTENSION_WHITELIST not found in file-vault deployment').to.not.equal(null);

    const whitelist = match[1].split(',').map(ext => ext.trim()).sort();
    // e.g. 'image/png' -> 'png'
    const expected = [...new Set(allowedMimeTypes.map(type => type.split('/')[1]))].sort();

    expect(whitelist).to.deep.equal(expected);
  });
});
