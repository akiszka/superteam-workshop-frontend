/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/first_program.json`.
 */
export type FirstProgram = {
  "address": "CTRjZk3T2gv725NoxYP3aERKXG2AYq7zWJLCAQvmnYCd",
  "metadata": {
    "name": "firstProgram",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "decrement",
      "discriminator": [
        106,
        227,
        168,
        59,
        248,
        27,
        150,
        101
      ],
      "accounts": [
        {
          "name": "signer",
          "signer": true
        },
        {
          "name": "adminAccount",
          "writable": true,
          "address": "admaFv4scM2FDN7gVJA8C1HMJtQv2YHkMPnShgXb7PY"
        },
        {
          "name": "counter",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  117,
                  110,
                  116,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "signer"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "increment",
      "discriminator": [
        11,
        18,
        104,
        9,
        104,
        174,
        59,
        33
      ],
      "accounts": [
        {
          "name": "signer",
          "signer": true
        },
        {
          "name": "adminAccount",
          "writable": true,
          "address": "admaFv4scM2FDN7gVJA8C1HMJtQv2YHkMPnShgXb7PY"
        },
        {
          "name": "counter",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  117,
                  110,
                  116,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "signer"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "initialize",
      "discriminator": [
        175,
        175,
        109,
        31,
        13,
        152,
        155,
        237
      ],
      "accounts": [
        {
          "name": "signer",
          "writable": true,
          "signer": true
        },
        {
          "name": "counter",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  117,
                  110,
                  116,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "signer"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    }
  ],
  "accounts": [
    {
      "name": "counterState",
      "discriminator": [
        98,
        23,
        205,
        159,
        14,
        202,
        79,
        139
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "alreadyInitialized",
      "msg": "Account is already initialized"
    },
    {
      "code": 6001,
      "name": "notInitialized",
      "msg": "Account is not initialized"
    },
    {
      "code": 6002,
      "name": "forbidden",
      "msg": "User cannot perform this action"
    },
    {
      "code": 6003,
      "name": "arithmetic",
      "msg": "Arithmetic error"
    },
    {
      "code": 6004,
      "name": "invalidAdmin",
      "msg": "Invalid admin account provided"
    }
  ],
  "types": [
    {
      "name": "counterState",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "value",
            "type": "u64"
          },
          {
            "name": "version",
            "type": "u8"
          }
        ]
      }
    }
  ]
};
