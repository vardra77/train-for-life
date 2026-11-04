import { useColors } from '@/constants/theme';
import { getUserID } from '@/src/api/auth';
import { deleteClass, formatMembers, removeUser } from '@/src/api/classes';
import { update } from '@/src/api/store';
import { Message } from '@/src/components/Message';
import { ModalHeader } from '@/src/components/ModalHeader';
import { TextField } from '@/src/components/TextField';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Alert, FlatList, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const PLACEHOLDER_IMAGE = require('@/assets/images/icon.png');
const MIN_NAME_LEN = 5;
const STORE_NAME = "Classes";

export function ClassView({ data, visible, onClose }) {
  const theme = useColors();
  const style = createStyle(theme);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [name, setName] = useState("");
  const [owner, setOwner] = useState("");
  const [list, setList] = useState([]);

  const userId = getUserID();
  const owns = data?.Owner === userId;

  const handleClose = () => {
    setUpdating(false);
    setOwner("");
    setList([]);
    onClose();
  };

  const onDelete = async (className) => {
    if (className != data?.Name) {
      Alert.alert("Failed to delete names do not match!")
      return;
    }
    setUpdating(true);

    await deleteClass(data?.id);

    handleClose();
  }

  const onSubmitName = async () => {
    setUpdating(true);
    if (name.length < MIN_NAME_LEN) {
      Alert.alert("Please enter a name longer than five characters!");
      return;
    }
    if (name == data?.Name) {
      Alert.alert("Please enter a new name!");
      return;
    }

    await update(
      STORE_NAME,
      {
        Name: name
      },
      data?.id
    );

    setUpdating(false);
    handleClose();
  }

  const onRemoveUser = async (targetUser) => {
    if(userId == targetUser) return;
    setUpdating(true);

    await removeUser(targetUser, data?.id);

    handleClose();
    setUpdating(false);
  }

  useEffect(() => {
    let cancelled = false;

    if (!data) return;

    const initInfo = async () => {
      const classList = await formatMembers(data);
      if (!classList) return;
      if (cancelled) return;

      const ownerData = classList.find(user => user.id === data.Owner)
      setOwner(ownerData.name || 'Unknown owner');

      setList(classList);
      setName(data?.Name);
    };

    initInfo();

    return () => {
      cancelled = true;
    };
  }, [data]);

  return (
    <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={style.container}>
        <Message
          visible={deleting}
          setVisible={setDeleting}
          header={"Action needed"}
          body={"Please enter your class name to delete!"}
          inputPlaceholder={data?.Name}
          buttonText={"Submit"}
          onSubmit={onDelete}
          takesInput={true}
        />
        <ModalHeader title={data?.Name || 'No class'} onClose={handleClose} />
        <View style={style.userInputCont}>
          <Text style={style.header}>{`Owned by ${owner || 'Unknown owner'}`}</Text>
          <TextField placeholder={data?.JoinCode} header="Class Code" editable={false} />
          <TextField loading={updating} placeholder={name} header="Class Name" editable={owns} onChangeText={setName} onSubmit={onSubmitName} />
          {
            (owns) && (
              <TouchableOpacity style={style.deleteButton} onPress={() => { setDeleting(true) }}>
                <Text style={style.deleteText}>Delete Class</Text>
              </TouchableOpacity>
            )
          }
          <Text style={style.header}>Members</Text>
          <FlatList
            data={list}
            style={style.memberList}
            renderItem={({ item }) => (
              <View>
                <View style={style.userFrame}>
                  <Image
                    style={style.userIcon}
                    source={item.icon ? { uri: item.icon } : PLACEHOLDER_IMAGE}
                    cachePolicy="memory-disk"
                  />
                  <View style={style.infoContainer}>
                    <Text style={style.userTitle}>{item.name || 'Unnamed member'}</Text>
                  </View>
                  {
                    (data && owns) && (
                      <TouchableOpacity style={style.removeButton}>
                        {
                          (item.id != userId) && (
                            <Ionicons onPress={() => { onRemoveUser(item.id) }} style={style.removeIcon} name="remove-circle-outline" />
                          )
                        }
                      </TouchableOpacity>
                    )
                  }
                </View>
                <View style={style.divider} />
              </View>
            )}
            keyExtractor={(item, index) => String(item.id || item.Id || item.uid || index)}
          />
        </View>
      </View>
    </Modal>
  );
}

const createStyle = (theme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.background,
      height: '100%',
      width: '100%',
      paddingTop: 40,
      zIndex: 2,
    },
    userInputCont: {
      width: '80%',
      flex: 1,
      alignSelf: 'center',
      marginTop: 30,
      borderRadius: 10,
      paddingVertical: 10,
      flexDirection: 'column',
    },
    memberList: {
      flex: 1,
      width: '100%',
    },
    header: {
      color: '#c4c4c49a',
      fontSize: 16,
      marginBottom: 20,
      fontWeight: '600',
      alignSelf: 'flex-start',
    },
    userFrame: {
      backgroundColor: theme.background,
      flexDirection: 'row',
      width: '100%',
      height: 50,
      alignItems: 'center',
      marginBottom: 5,
    },
    infoContainer: {
      flexDirection: 'column',
      marginLeft: 10,
      marginBottom: 10,
    },
    userTitle: {
      color: theme.text,
      fontSize: 25,
      fontWeight: 'bold',
      alignSelf: 'flex-start',
    },
    userNotes: {
      color: theme.text,
      fontSize: 20,
      fontStyle: 'italic',
      alignSelf: 'flex-start',
    },
    userIcon: {
      width: 50,
      height: 50,
      borderRadius: 40,
      marginLeft: 5,
    },
    divider: {
      width: '100%',
      height: 2,
      backgroundColor: '#c4c4c49a',
      marginBottom: 10,
    },
    removeButton: {
      width: 40,
      height: 40,
      marginLeft: 30,
      alignItems: 'center',
    },
    removeIcon: {
      color: 'red',
      fontSize: 35,
    },
    deleteButton: {
      width: 'auto',
      height: 20,
      alignItems: 'center',
      marginBottom: 20

    },
    deleteText: {
      color: '#ff00006d',
      fontSize: 15,
    }
  });
