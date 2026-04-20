import { test } from 'node:test';
import assert from 'node:assert';
import { getActionButtons } from './script.js';

test('getActionButtons returns approve and reject buttons for Pending status', () => {
    const donation = {
        donorName: 'John Doe',
        status: 'Pending'
    };
    const result = getActionButtons(donation);

    assert.match(result, /btn-approve/);
    assert.match(result, /APPROVE/);
    assert.match(result, /btn-reject/);
    assert.match(result, /REJECT/);
    assert.match(result, /handleDonation\('approve', 'John Doe'\)/);
    assert.match(result, /handleDonation\('reject', 'John Doe'\)/);
});

test('getActionButtons returns success span for Approved status', () => {
    const donation = {
        donorName: 'John Doe',
        status: 'Approved',
        unitsAdded: 5
    };
    const result = getActionButtons(donation);

    assert.match(result, /units-added success/);
    assert.match(result, /5 Unit Added To Stock/);
});

test('getActionButtons returns danger span for Rejected status', () => {
    const donation = {
        donorName: 'John Doe',
        status: 'Rejected',
        unitsAdded: 0
    };
    const result = getActionButtons(donation);

    assert.match(result, /units-added danger/);
    assert.match(result, /0 Unit Added To Stock/);
});
